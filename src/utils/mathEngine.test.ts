import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_QUESTIONS,
  RICE_CHART_DATA,
  STIMULUS_GROUPS,
  computeCumulativeStock,
  computeStats,
} from '../data/questions';
import { COVER_QUOTE, RESULTS_QUOTE, SLIDE_QUOTES } from '../data/quotes';
import { calculateIrtResult } from './irt';
import { OptionKey } from '../types';

function comb(n: number, k: number): number {
  let num = 1;
  let den = 1;
  for (let i = 0; i < k; i++) {
    num *= n - i;
    den *= i + 1;
  }
  return num / den;
}

test('PDF structure fidelity: exactly 5 stimulus groups and 20 sequential questions', () => {
  assert.equal(STIMULUS_GROUPS.length, 5);
  assert.equal(ALL_QUESTIONS.length, 20);
  const numbers = ALL_QUESTIONS.map((q) => q.number);
  assert.deepEqual(
    numbers,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );
  assert.deepEqual(
    STIMULUS_GROUPS.map((g) => g.questions.length),
    [4, 4, 4, 4, 4]
  );
  assert.equal(STIMULUS_GROUPS[1].visualType, 'grid_board');
  assert.equal(STIMULUS_GROUPS[2].visualType, 'lamp_shadow');
  assert.equal(STIMULUS_GROUPS[3].visualType, 'supply_sales_chart');
});

test('Every slide has unique non-repeating motivational header and footer quotes', () => {
  const allQuotes: string[] = [
    COVER_QUOTE.header,
    COVER_QUOTE.footer,
    RESULTS_QUOTE.header,
    RESULTS_QUOTE.footer,
    ...Object.values(SLIDE_QUOTES).flatMap((q) => [q.header, q.footer]),
  ];
  const unique = new Set(allQuotes);
  assert.equal(unique.size, allQuotes.length, 'Motivational quotes must never repeat');
});

test('Answer keys are evenly distributed (4 each A-E) and every question has formal + kilat explanations', () => {
  const counts: Record<OptionKey, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of ALL_QUESTIONS) {
    counts[q.correctKey] += 1;
    assert.ok(q.formal.steps.length >= 2, `Q${q.number} needs formal steps`);
    assert.ok(q.kilat.steps.length >= 2, `Q${q.number} needs kilat steps`);
    assert.ok(q.spokenPrompt.length > 10, `Q${q.number} needs narration`);
  }
  assert.deepEqual(counts, { A: 4, B: 4, C: 4, D: 4, E: 4 });
});

test('TEKS 1 (Q1-Q4) combinatorics and probability mathematical verification', () => {
  // 12 putra, 8 putri (20 total)
  assert.equal(8 * 19 * 18, 2736); // Q1 -> E
  assert.equal(comb(8, 3) / comb(20, 3), 14 / 285); // Q2 -> B
  const q3Num = comb(12, 1) * comb(8, 3) + comb(12, 3) * comb(8, 1);
  assert.equal(q3Num / comb(20, 4), 128 / 255); // Q3 -> D
  const q4Num = 8 * (12 * 7 + 7 * 12);
  const q4Den = 20 * 19 * 18;
  assert.equal(q4Num / q4Den, 56 / 285); // Q4 -> A
});

test('TEKS 2 (Q5-Q8) 6x6 board powers of 2 verification', () => {
  const cell = (row: number, col: number) => 2 ** (6 * (row - 1) + (col - 1));
  assert.equal(cell(1, 1), 1); // 2^(6*1-6)
  assert.equal(cell(2, 1), 64); // 2^(6*2-6)
  assert.equal(cell(2, 3), 256); // Q6 s1: Ya
  assert.equal(1 + 2 + 4 + 8 + 16, 31); // Q6 s2: Ya
  assert.equal(Math.log2(cell(6, 6)), 35); // Q6 s3: 2^35 != 2^36 (Tidak)
  assert.equal(cell(3, 1) / cell(2, 2), 32); // Q7 -> D
  let q8Sum = 0;
  for (let n = 1; n <= 6; n++) {
    q8Sum += 2 ** (n - 1) / 2 ** (2 * n - 2);
  }
  assert.equal(q8Sum, 63 / 32); // Q8 -> E
});

test('TEKS 3 (Q9-Q12) lamp shadow geometry verification', () => {
  const H = 5;
  const AB = 1.2;
  const ApBp = 2.0;
  const d = (AB / ApBp) * H;
  assert.equal(H - d, 2.0); // Q9 -> B
  const areaTable = 0.6;
  const areaShadow = areaTable * (ApBp / AB) ** 2;
  assert.ok(Math.abs(areaShadow - 5 / 3) < 1e-9); // Q10 -> C (1 2/3)
  const droneHeight = 2.5;
  const shadowDist8s = 6;
  const droneDist4s = shadowDist8s * ((H - droneHeight) / H) * (4 / 8);
  assert.equal(droneDist4s, 1.5); // Q11 -> C
  const distPedestal = 3;
  const hPedestal = 1;
  const hStatue = 1.5;
  const x1 = distPedestal * (H / (H - hPedestal));
  const x2 = distPedestal * (H / (H - (hPedestal + hStatue)));
  assert.equal(x2 - x1, 9 / 4); // Q12 -> B
});

test('TEKS 4 (Q13-Q16) cumulative stock, mean, profit, and std deviation verification', () => {
  const stocks = computeCumulativeStock(RICE_CHART_DATA);
  assert.deepEqual(stocks, [8, 10, 7, 7, 5, 3, 2]);
  assert.equal(Math.max(...stocks), 10); // Selasa (Q13 -> B, Q14 s1: Ya)
  assert.equal(stocks[2], 7); // Rabu (Q14 s2: Ya)
  assert.equal(stocks[3], 7); // Kamis (Q14 s2: Ya)
  const { mean, popStd, sampleStd } = computeStats(stocks);
  assert.equal(mean, 6); // Q14 s3 says 5 -> Tidak

  const totalTerjual = RICE_CHART_DATA.reduce((a, b) => a + b.terjual, 0);
  assert.equal(totalTerjual, 90);
  const profitJuta = 0.6 * totalTerjual * 1.25;
  assert.equal(profitJuta, 67.5); // Q15 -> D

  const thresholdPop = mean + 0.25 * popStd;
  const thresholdSample = mean + 0.25 * sampleStd;
  const unsafePop = RICE_CHART_DATA.filter((_, i) => stocks[i] <= thresholdPop).map((d) => d.day);
  const unsafeSample = RICE_CHART_DATA.filter((_, i) => stocks[i] <= thresholdSample).map(
    (d) => d.day
  );
  assert.deepEqual(unsafePop, ['Jumat', 'Sabtu', 'Minggu']); // Q16 -> E
  assert.deepEqual(unsafeSample, ['Jumat', 'Sabtu', 'Minggu']);
});

test('TEKS 5 (Q17-Q20) field area, trench spacing, and cost verification', () => {
  assert.equal(64 / 10000, 0.0064); // Q17 -> D
  assert.equal((30 * 64) / 24, 80); // Q18 -> C
  const widthWithTrench = 3 * 8 + (3 - 1) * 0.5;
  const lengthWithTrench = 10 * 8 + (10 - 1) * 0.5;
  assert.equal(widthWithTrench, 25); // Q19 -> E
  assert.equal(lengthWithTrench, 84.5);
  assert.equal((22500000 / 750000) * 64, 1920); // Q20 -> A
});

test('Ya/Tidak table questions (Q6 & Q14) sync accurately with correctKey pattern', () => {
  for (const num of [6, 14]) {
    const q = ALL_QUESTIONS.find((item) => item.number === num)!;
    assert.equal(q.format, 'ya_tidak_table_pg');
    assert.ok(q.tableStatements && q.tableChoicePatterns);
    const expectedPattern = q.tableStatements.map((s) => s.correct);
    assert.deepEqual(q.tableChoicePatterns[q.correctKey], expectedPattern);
  }
});

test('2PL IRT scoring engine stays bounded 200-800, strictly monotonic, and discriminates item difficulty', () => {
  const zeroRes = calculateIrtResult(ALL_QUESTIONS, {});
  assert.equal(zeroRes.scaledScore, 200);
  assert.equal(zeroRes.correctCount, 0);

  const allCorrect: Record<number, OptionKey> = {};
  for (const q of ALL_QUESTIONS) allCorrect[q.number] = q.correctKey;
  const perfectRes = calculateIrtResult(ALL_QUESTIONS, allCorrect);
  assert.equal(perfectRes.scaledScore, 800);
  assert.equal(perfectRes.correctCount, 20);

  // Monotonic check: 10 correct vs 11 correct
  const ans10: Record<number, OptionKey> = {};
  for (let i = 0; i < 10; i++) ans10[ALL_QUESTIONS[i].number] = ALL_QUESTIONS[i].correctKey;
  const ans11 = { ...ans10, [ALL_QUESTIONS[10].number]: ALL_QUESTIONS[10].correctKey };
  assert.ok(
    calculateIrtResult(ALL_QUESTIONS, ans11).theta >
      calculateIrtResult(ALL_QUESTIONS, ans10).theta
  );

  // Difficulty sensitivity: 5 hardest right > 5 easiest right (non-linear IRT!)
  const sortedByB = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easiest5: Record<number, OptionKey> = {};
  const hardest5: Record<number, OptionKey> = {};
  for (let i = 0; i < 5; i++) {
    easiest5[sortedByB[i].number] = sortedByB[i].correctKey;
    hardest5[sortedByB[sortedByB.length - 1 - i].number] =
      sortedByB[sortedByB.length - 1 - i].correctKey;
  }
  const easyScore = calculateIrtResult(ALL_QUESTIONS, easiest5).scaledScore;
  const hardScore = calculateIrtResult(ALL_QUESTIONS, hardest5).scaledScore;
  assert.ok(
    hardScore > easyScore,
    `Hard items (${hardScore}) must score higher than easy items (${easyScore})`
  );
});
