import React from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Maximize2,
  Minimize2,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { COVER_QUOTE } from '../data/quotes';

interface CoverViewProps {
  answeredCount: number;
  totalQuestions: number;
  hasSavedSession: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartLatihan: () => void;
  onStartTryout: () => void;
  onRequestReset: () => void;
}

export const CoverView: React.FC<CoverViewProps> = ({
  answeredCount,
  totalQuestions,
  hasSavedSession,
  isFullscreen,
  onToggleFullscreen,
  onStartLatihan,
  onStartTryout,
  onRequestReset,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white blueprint-grid">
      {/* Motivational header bar */}
      <header className="w-full border-b border-blue-100 bg-white/95 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-blue-900 leading-snug">
            {COVER_QUOTE.header}
          </p>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Main Cover Hero */}
      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left hero copy */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-sm font-bold text-blue-700 tracking-wide">
                <span>SNBT 2027</span>
                <span aria-hidden="true" className="text-blue-300">·</span>
                <span className="text-cyan-700">Computer-Based Test</span>
              </div>

              <h1
                className="mt-4 font-display font-extrabold text-slate-900 tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.75rem)', textWrap: 'balance' }}
              >
                Penalaran Matematika{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500">
                  Gacor Mister Jonas 2
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                Paket latihan dan simulasi try out interaktif berstandar SNBT 2027 dengan 5
                kelompok stimulus utuh, pembahasan formal dan kilat dua pendekatan, narator audio
                multibahasa, serta estimasi skor IRT rentang 200–800.
              </p>

              {/* Primary Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartLatihan}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <BookOpenCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>MULAI LATIHAN</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onStartTryout}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.99] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                  <Timer className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>MULAI TRY OUT</span>
                </button>
              </div>

              {hasSavedSession && (
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600">
                  <span>
                    Progres tersimpan: <strong className="font-mono tabular-nums text-blue-700">{answeredCount}/{totalQuestions}</strong> soal terjawab.
                  </span>
                  <button
                    type="button"
                    onClick={onRequestReset}
                    className="inline-flex items-center gap-1 font-semibold text-rose-600 hover:text-rose-700 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset Progres
                  </button>
                </div>
              )}
            </div>

            {/* Right visual showcase card */}
            <div className="lg:col-span-5">
              <div className="energy-border-card">
                <div className="energy-border-inner p-6 sm:p-7">
                  <div className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                    Ringkasan Paket Soal
                  </div>
                  <h2 className="mt-1.5 text-xl font-display font-bold text-slate-900">
                    Struktur Ujian SNBT 2027
                  </h2>

                  <div className="mt-5 divide-y divide-slate-100">
                    {[
                      {
                        label: 'TEKS 1 · Soal 1–4',
                        topic: 'Kombinatorika & Peluang',
                        detail: 'Teks bacaan · Pilihan Ganda',
                      },
                      {
                        label: 'TEKS 2 · Soal 5–8',
                        topic: 'Barisan & Deret Papan 6×6',
                        detail: 'Diagram papan · PG & Tabel Ya/Tidak',
                      },
                      {
                        label: 'TEKS 3 · Soal 9–12',
                        topic: 'Geometri & Proyeksi Bayangan',
                        detail: 'Diagram garis cahaya · Pilihan Ganda',
                      },
                      {
                        label: 'TEKS 4 · Soal 13–16',
                        topic: 'Statistika & Diagram Garis',
                        detail: 'Grafik interaktif · PG & Tabel Ya/Tidak',
                      },
                      {
                        label: 'TEKS 5 · Soal 17–20',
                        topic: 'Aljabar & Geometri Lahan',
                        detail: 'Teks bacaan · Pilihan Ganda',
                      },
                    ].map((item) => (
                      <div key={item.label} className="py-3 flex items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-mono font-semibold text-blue-700">
                            {item.label}
                          </div>
                          <div className="text-sm font-semibold text-slate-900 mt-0.5">
                            {item.topic}
                          </div>
                        </div>
                        <div className="text-[11px] text-slate-500 text-right leading-snug max-w-[140px]">
                          {item.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width concise 4-column metric strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200">
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900">5</div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">Kelompok stimulus utuh</p>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900">20</div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">Soal tervalidasi matematis</p>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-amber-600">
                42,5 mnt
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">Durasi resmi simulasi</p>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-blue-700">200–800</div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">Estimasi skor 2PL IRT</p>
            </div>
          </div>
        </div>
      </main>

      {/* Motivational footer bar */}
      <footer className="w-full border-t border-slate-200 bg-slate-50/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p className="italic text-slate-700 text-center sm:text-left">
            &ldquo;{COVER_QUOTE.footer}&rdquo;
          </p>
          <span className="text-slate-500 whitespace-nowrap shrink-0">
            Penalaran Matematika Gacor Mister Jonas 2
          </span>
        </div>
      </footer>
    </div>
  );
};
