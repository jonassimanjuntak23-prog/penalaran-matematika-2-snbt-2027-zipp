import { IrtScoreResult, OptionKey, Question, TopicMastery } from '../types';

/**
 * Logistic probability function for 2PL IRT model:
 * P(correct | theta) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = Math.max(-20, Math.min(20, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

/**
 * Standard normal prior density for EAP (Expected A Posteriori) Bayesian estimation.
 * Using EAP prevents theta from diverging to +/-infinity for 0/20 or 20/20 scores.
 */
function normalPrior(theta: number): number {
  return Math.exp(-0.5 * theta * theta) / Math.sqrt(2 * Math.PI);
}

/**
 * Estimates latent ability theta in [-3, 3] and standard error using
 * 2PL IRT Expected A Posteriori (EAP) numerical quadrature (61 grid points).
 *
 * Strictly monotonic with respect to answering any item correctly,
 * and differentiates hard/high-discrimination items from easy ones.
 */
export function estimateThetaEAP(
  questions: Question[],
  answers: Record<number, OptionKey>
): { theta: number; se: number } {
  const GRID_MIN = -3.2;
  const GRID_MAX = 3.2;
  const POINTS = 65;
  const step = (GRID_MAX - GRID_MIN) / (POINTS - 1);

  const logWeights: number[] = [];
  const grid: number[] = [];

  for (let i = 0; i < POINTS; i++) {
    const t = GRID_MIN + i * step;
    grid.push(t);
    let logPost = Math.log(normalPrior(t));

    for (const q of questions) {
      const p = Math.min(0.999999, Math.max(0.000001, probability2PL(t, q.irt.a, q.irt.b)));
      const userAnswer = answers[q.number];
      const isCorrect = userAnswer === q.correctKey;
      logPost += isCorrect ? Math.log(p) : Math.log(1 - p);
    }
    logWeights.push(logPost);
  }

  // Log-sum-exp trick for numerical stability
  const maxLog = Math.max(...logWeights);
  let sumW = 0;
  let sumWT = 0;
  for (let i = 0; i < POINTS; i++) {
    const w = Math.exp(logWeights[i] - maxLog);
    sumW += w;
    sumWT += w * grid[i];
  }

  const theta = sumWT / sumW;

  let sumVar = 0;
  for (let i = 0; i < POINTS; i++) {
    const w = Math.exp(logWeights[i] - maxLog);
    sumVar += w * (grid[i] - theta) ** 2;
  }
  const se = Math.sqrt(sumVar / sumW);

  return {
    theta: Math.max(-3, Math.min(3, theta)),
    se,
  };
}

/**
 * Scales theta from [-3, +3] to SNBT-style range [200, 800] using a smooth
 * linear-anchored clamp with theoretical zero/perfect anchors.
 * Guaranteed: 200 <= scaledScore <= 800.
 */
export function thetaToSnbtScore(theta: number): number {
  const clamped = Math.max(-3, Math.min(3, theta));
  // Using [-2.5, +2.5] practical EAP span scaled onto [200, 800]
  const raw = 500 + clamped * 120;
  return Math.round(Math.max(200, Math.min(800, raw)));
}

function getLevelLabel(score: number): string {
  if (score >= 700) return 'Sangat Unggul';
  if (score >= 600) return 'Siap Bersaing PTN Favorit';
  if (score >= 500) return 'Berkembang Baik';
  if (score >= 400) return 'Perlu Pemantapan Konsep';
  return 'Fokus Penguatan Dasar';
}

export function calculateIrtResult(
  questions: Question[],
  answers: Record<number, OptionKey>
): IrtScoreResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const topicMap = new Map<string, { correct: number; total: number }>();

  for (const q of questions) {
    const entry = topicMap.get(q.topic) ?? { correct: 0, total: 0 };
    entry.total += 1;

    const ans = answers[q.number];
    if (!ans) {
      unansweredCount += 1;
    } else if (ans === q.correctKey) {
      correctCount += 1;
      entry.correct += 1;
    } else {
      wrongCount += 1;
    }
    topicMap.set(q.topic, entry);
  }

  const { theta, se } = estimateThetaEAP(questions, answers);

  // Anchor pure extremes cleanly while preserving full 2PL EAP discrimination elsewhere
  let scaledScore = thetaToSnbtScore(theta);
  if (correctCount === 0) scaledScore = 200;
  if (correctCount === totalQuestions && totalQuestions > 0) scaledScore = 800;

  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const topicBreakdown: TopicMastery[] = Array.from(topicMap.entries()).map(([topic, stats]) => {
    const acc = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    const status: TopicMastery['status'] =
      acc >= 75 ? 'Kuat' : acc >= 50 ? 'Cukup' : 'Perlu Penguatan';
    return {
      topic,
      correct: stats.correct,
      total: stats.total,
      accuracy: acc,
      status,
    };
  });

  const weakTopics = topicBreakdown.filter((t) => t.status === 'Perlu Penguatan');
  const midTopics = topicBreakdown.filter((t) => t.status === 'Cukup');
  const strongTopics = topicBreakdown.filter((t) => t.status === 'Kuat');

  const recommendations: string[] = [];

  if (unansweredCount > 0) {
    recommendations.push(
      `Masih ada ${unansweredCount} soal belum terjawab. Pada SNBT tidak ada sistem pengurangan nilai, pastikan semua nomor terisi sebelum waktu berakhir.`
    );
  }

  if (weakTopics.length > 0) {
    recommendations.push(
      `Prioritaskan latihan ulang pada materi: ${weakTopics.map((t) => t.topic).join(', ')}. Pelajari tab Pembahasan Formal terlebih dahulu untuk mengunci konsep dasarnya.`
    );
  }

  if (midTopics.length > 0) {
    recommendations.push(
      `Materi ${midTopics.map((t) => t.topic).join(', ')} sudah cukup baik. Gunakan Pembahasan Kilat untuk melatih kecepatan dan menghindari jebakan perhitungan.`
    );
  }

  if (strongTopics.length === topicBreakdown.length && totalQuestions > 0) {
    recommendations.push(
      'Penguasaan seluruh topik sangat merata! Pertahankan ritme pengerjaan dengan target waktu di bawah 38 menit per paket.'
    );
  } else if (strongTopics.length > 0) {
    recommendations.push(
      `Pertahankan kekuatanmu di ${strongTopics.map((t) => t.topic).join(', ')} dan gunakan sebagai lumbung poin cepat saat Try Out.`
    );
  }

  return {
    scaledScore,
    theta: Number(theta.toFixed(2)),
    standardError: Number(se.toFixed(2)),
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    levelLabel: getLevelLabel(scaledScore),
    topicBreakdown,
    recommendations,
    disclaimer:
      'Skor ini merupakan estimasi latihan berbasis simulasi model 2PL Item Response Theory (IRT) dengan parameter kesulitan & daya pembeda simulasi (rentang 200–800), bukan skor resmi SNPMB.',
  };
}
