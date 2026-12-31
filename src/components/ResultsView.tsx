import React from 'react';
import {
  ArrowLeft,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Home,
  Info,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { IrtScoreResult } from '../types';
import { RESULTS_QUOTE } from '../data/quotes';

interface ResultsViewProps {
  result: IrtScoreResult;
  onReviewSolutions: () => void;
  onBackHome: () => void;
  onRequestReset: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  result,
  onReviewSolutions,
  onBackHome,
  onRequestReset,
}) => {
  const gaugePercent = Math.max(0, Math.min(100, ((result.scaledScore - 200) / 600) * 100));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header motivation */}
      <header className="w-full bg-white border-b border-blue-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-blue-900">{RESULTS_QUOTE.header}</p>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Beranda</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Hero Score Card */}
        <section className="energy-border-card" aria-label="Hasil Estimasi Skor IRT">
          <div className="energy-border-inner p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Hasil Try Out SNBT 2027 · Penalaran Matematika</span>
                </div>
                <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Estimasi Skor IRT: {result.levelLabel}
                </h1>
                <p className="mt-2 text-sm text-slate-600 max-w-xl leading-relaxed">
                  Estimasi kemampuan laten{' '}
                  <span className="font-mono font-semibold text-slate-900">
                    θ = {result.theta >= 0 ? `+${result.theta}` : result.theta}
                  </span>{' '}
                  (galat baku{' '}
                  <span className="font-mono text-slate-800">{result.standardError}</span>)
                  dihitung menggunakan model 2-Parameter Logistic (2PL).
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end shrink-0">
                <span className="text-xs font-semibold text-slate-500">Skor Estimasi (200–800)</span>
                <div
                  className="font-mono font-extrabold text-5xl sm:text-6xl tabular-nums text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 leading-none mt-1"
                  data-testid="irt-score-value"
                >
                  {result.scaledScore}
                </div>
              </div>
            </div>

            {/* Score gauge 200..800 */}
            <div className="mt-6">
              <div className="h-3.5 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-cyan-500 to-blue-600 transition-all duration-500"
                  style={{ width: `${gaugePercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] font-mono tabular-nums text-slate-500">
                <span>200</span>
                <span>400</span>
                <span>600</span>
                <span>800</span>
              </div>
            </div>

            {/* 4 Key Counters */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Benar
                </div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-900">
                  {result.correctCount}
                </div>
              </div>
              <div className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                  <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  Salah
                </div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-rose-900">
                  {result.wrongCount}
                </div>
              </div>
              <div className="rounded-xl bg-slate-100/80 border border-slate-200 p-3.5">
                <div className="text-xs font-semibold text-slate-600">Kosong</div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-800">
                  {result.unansweredCount}
                </div>
              </div>
              <div className="rounded-xl bg-blue-50/80 border border-blue-200 p-3.5">
                <div className="text-xs font-semibold text-blue-800">Akurasi</div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-blue-900">
                  {result.accuracyPercent}%
                </div>
              </div>
            </div>

            {/* Honest disclaimer */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-amber-50/70 border border-amber-200 p-3.5 text-xs text-amber-950 leading-relaxed">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{result.disclaimer}</p>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReviewSolutions}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                <span>Lihat Pembahasan Lengkap</span>
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Cover</span>
              </button>
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset & Ulangi</span>
              </button>
            </div>
          </div>
        </section>

        {/* Topic mastery & study recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Analisis Penguasaan per Materi
            </h2>
            <div className="mt-4 space-y-4">
              {result.topicBreakdown.map((item) => (
                <div key={item.topic}>
                  <div className="flex items-center justify-between gap-2 text-sm mb-1.5">
                    <span className="font-semibold text-slate-800">{item.topic}</span>
                    <span className="font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
                      {item.correct}/{item.total} ({item.accuracy}%) ·{' '}
                      <strong
                        className={
                          item.status === 'Kuat'
                            ? 'text-emerald-700'
                            : item.status === 'Cukup'
                            ? 'text-amber-700'
                            : 'text-rose-700'
                        }
                      >
                        {item.status}
                      </strong>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.status === 'Kuat'
                          ? 'bg-emerald-500'
                          : item.status === 'Cukup'
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${item.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Rekomendasi Belajar
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed list-disc list-inside">
              {result.recommendations.map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="w-full bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 text-center sm:text-left text-xs text-slate-600">
          <span className="italic">&ldquo;{RESULTS_QUOTE.footer}&rdquo;</span>
        </div>
      </footer>
    </div>
  );
};
