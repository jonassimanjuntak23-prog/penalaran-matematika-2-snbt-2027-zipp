import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Grid2X2,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS, STIMULUS_GROUPS } from '../data/questions';
import { SLIDE_QUOTES } from '../data/quotes';
import { OptionKey } from '../types';
import { formatTimer } from '../utils/storage';
import { stopSpeech } from '../utils/speech';
import { MathText } from './MathText';
import { StimulusVisuals } from './StimulusVisuals';
import { AudioControls } from './AudioControls';
import { QuestionCard } from './QuestionCard';

interface ExamWorkspaceProps {
  mode: 'latihan' | 'tryout';
  reviewMode: boolean;
  currentSlideIndex: number;
  answers: Record<number, OptionKey>;
  flagged: Record<number, boolean>;
  tableDrafts: Record<number, (boolean | null)[]>;
  tryoutRemainingSec: number;
  isFullscreen: boolean;
  onSelectSlide: (idx: number) => void;
  onSelectAnswer: (questionNumber: number, key: OptionKey) => void;
  onToggleTableRow: (questionNumber: number, rowIndex: number, value: boolean) => void;
  onToggleFlag: (questionNumber: number) => void;
  onToggleFullscreen: () => void;
  onGoHome: () => void;
  onRequestReset: () => void;
  onRequestSubmit: () => void;
  onViewResults: () => void;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  mode,
  reviewMode,
  currentSlideIndex,
  answers,
  flagged,
  tableDrafts,
  tryoutRemainingSec,
  isFullscreen,
  onSelectSlide,
  onSelectAnswer,
  onToggleTableRow,
  onToggleFlag,
  onToggleFullscreen,
  onGoHome,
  onRequestReset,
  onRequestSubmit,
  onViewResults,
}) => {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  const group = STIMULUS_GROUPS[currentSlideIndex] ?? STIMULUS_GROUPS[0];
  const quote = SLIDE_QUOTES[group.id] ?? SLIDE_QUOTES['teks-1'];
  const answeredCount = Object.keys(answers).length;
  const totalCount = ALL_QUESTIONS.length;
  const progressPercent = Math.round((answeredCount / totalCount) * 100);
  const isLowTime = mode === 'tryout' && !reviewMode && tryoutRemainingSec <= 300;

  // Stop speech and center active tab horizontally when changing slides
  useEffect(() => {
    stopSpeech();
    setActiveAudioId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const tabEl = document.getElementById(`tab-${group.id}`);
    tabEl?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [currentSlideIndex, group.id]);

  const jumpToQuestion = (qNumber: number) => {
    const targetSlideIdx = STIMULUS_GROUPS.findIndex((g) =>
      g.questions.some((q) => q.number === qNumber)
    );
    if (targetSlideIdx === -1) return;

    setNavDrawerOpen(false);
    if (targetSlideIdx !== currentSlideIndex) {
      onSelectSlide(targetSlideIdx);
      setTimeout(() => {
        const el = document.getElementById(`soal-${qNumber}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      const el = document.getElementById(`soal-${qNumber}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Slim Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-xs">
        {/* Unique motivational line on desktop */}
        <div className="hidden md:block bg-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 text-xs font-medium text-center">
            {quote.header}
          </div>
        </div>

        {/* Main Workspace Control Row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Kembali ke beranda"
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-blue-700 transition-colors shrink-0 cursor-pointer"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-display font-bold text-slate-900 truncate">
                {reviewMode
                  ? 'Review Pembahasan Try Out'
                  : mode === 'tryout'
                  ? 'Mode Try Out SNBT 2027'
                  : 'Mode Latihan Terarah'}
              </div>
              <div className="text-[11px] text-slate-500 flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-mono tabular-nums font-semibold text-blue-700">
                  {answeredCount}/{totalCount}
                </span>
                <span>terjawab ({progressPercent}%)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Countdown timer in Try Out mode */}
            {mode === 'tryout' && !reviewMode && (
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-bold tabular-nums border whitespace-nowrap ${
                  isLowTime
                    ? 'bg-rose-50 border-rose-300 text-rose-700'
                    : 'bg-blue-50 border-blue-200 text-blue-800'
                }`}
                aria-label={`Sisa waktu ${formatTimer(tryoutRemainingSec)}`}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{formatTimer(tryoutRemainingSec)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setNavDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Grid2X2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Nomor Soal</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="p-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              aria-label="Reset progres"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>

            {mode === 'tryout' && !reviewMode && (
              <button
                type="button"
                onClick={onRequestSubmit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Selesai</span>
              </button>
            )}

            {(reviewMode || mode === 'latihan') && (
              <button
                type="button"
                onClick={onViewResults}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Lihat Skor IRT</span>
                <span className="sm:hidden">Skor</span>
              </button>
            )}
          </div>
        </div>

        {/* Thin progress line */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Mobile motivational header quote */}
      <div className="md:hidden bg-blue-700 text-white px-4 py-2 text-xs font-medium text-center leading-snug">
        {quote.header}
      </div>

      {/* Stimulus group tabs (keeps shared stimulus + questions together per slide!) */}
      <nav
        className="max-w-7xl mx-auto w-full px-3 sm:px-6 pt-4"
        aria-label="Navigasi kelompok stimulus"
      >
        <div className="flex items-center gap-2 overflow-x-auto thin-scroll pb-1">
          {STIMULUS_GROUPS.map((g, idx) => {
            const isActive = idx === currentSlideIndex;
            const gAnswered = g.questions.filter((q) => Boolean(answers[q.number])).length;
            const gFlagged = g.questions.some((q) => Boolean(flagged[q.number]));
            const isComplete = gAnswered === g.questions.length;

            return (
              <button
                key={g.id}
                type="button"
                ref={
                  isActive
                    ? (el) => {
                        el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                      }
                    : undefined
                }
                onClick={() => onSelectSlide(idx)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                <span className="font-mono">{g.code}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive
                      ? 'text-blue-100'
                      : isComplete
                      ? 'text-emerald-700'
                      : 'text-slate-400'
                  }`}
                >
                  {gAnswered}/{g.questions.length}
                </span>
                {gFlagged && mode === 'tryout' && !reviewMode && (
                  <span
                    className={`w-2 h-2 rounded-full ${isActive ? 'bg-amber-300' : 'bg-amber-500'}`}
                    title="Ada soal ragu-ragu"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Split Workspace: Left Sticky Stimulus | Right All Linked Questions */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-5 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Stimulus Column (Sticky on desktop so context is never lost!) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[116px] lg:max-h-[calc(100vh-136px)] lg:overflow-y-auto thin-scroll">
            <div className="stimulus-frame">
              <div className="stimulus-frame-inner p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-blue-100">
                  <div className="text-xs font-bold text-blue-700 flex items-center gap-2">
                    <span className="font-mono">{group.code}</span>
                    <span aria-hidden="true" className="text-blue-300">·</span>
                    <span>{group.questionRangeLabel}</span>
                  </div>
                  <AudioControls
                    id={`stim-${group.id}`}
                    activeAudioId={activeAudioId}
                    onActivate={setActiveAudioId}
                    text={group.spokenText}
                    label={group.code}
                    compact
                  />
                </div>

                <h2 className="mt-3.5 font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                  {group.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-blue-700">{group.topic}</p>

                <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-800">
                  {group.paragraphs.map((para, i) => (
                    <p key={i}>
                      <MathText text={para} />
                    </p>
                  ))}
                </div>

                {/* Faithful Visual Stimulus (6x6 Board / SVG Lamp-Shadow / SVG Line Chart) */}
                <StimulusVisuals
                  visualType={group.visualType}
                  caption={group.visualCaption}
                  chartData={group.chartData}
                />
              </div>
            </div>
          </aside>

          {/* Linked Questions Column */}
          <section
            className="lg:col-span-7 space-y-6"
            aria-label={`Daftar soal untuk ${group.code}`}
          >
            {group.questions.map((question) => (
              <QuestionCard
                key={question.number}
                question={question}
                selectedKey={answers[question.number]}
                tableDraft={tableDrafts[question.number]}
                isFlagged={Boolean(flagged[question.number])}
                mode={mode}
                reviewMode={reviewMode}
                activeAudioId={activeAudioId}
                onActivateAudio={setActiveAudioId}
                onSelectAnswer={onSelectAnswer}
                onToggleTableRow={onToggleTableRow}
                onToggleFlag={onToggleFlag}
              />
            ))}

            {/* Bottom Slide Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-4">
              <button
                type="button"
                disabled={currentSlideIndex === 0}
                onClick={() => onSelectSlide(Math.max(0, currentSlideIndex - 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-slate-800 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Stimulus Sebelumnya</span>
              </button>

              {currentSlideIndex < STIMULUS_GROUPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    onSelectSlide(Math.min(STIMULUS_GROUPS.length - 1, currentSlideIndex + 1))
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Stimulus Berikutnya</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : mode === 'tryout' && !reviewMode ? (
                <button
                  type="button"
                  onClick={onRequestSubmit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Kumpulkan Try Out</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onViewResults}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat Hasil & Skor IRT</span>
                </button>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Motivational footer */}
      <footer className="w-full bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p className="italic text-slate-700 text-center sm:text-left">
            &ldquo;{quote.footer}&rdquo;
          </p>
          <span className="font-mono text-slate-500 whitespace-nowrap shrink-0">
            Slide {currentSlideIndex + 1}/{STIMULUS_GROUPS.length} · {group.code}
          </span>
        </div>
      </footer>

      {/* Slide-over Question Navigator Drawer (1..20) */}
      {navDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Nomor Soal 1 sampai 20"
        >
          <div className="w-full max-w-sm bg-white h-full shadow-2xl flex flex-col">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-display font-bold text-slate-900">Navigasi Nomor Soal</h3>
              <button
                type="button"
                onClick={() => setNavDrawerOpen(false)}
                aria-label="Tutup panel navigasi soal"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-5">
              {STIMULUS_GROUPS.map((g) => (
                <div key={g.id}>
                  <div className="text-xs font-bold text-slate-500 mb-2 flex items-center justify-between">
                    <span>
                      {g.code} · {g.topic}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {g.questions.map((q) => {
                      const ans = answers[q.number];
                      const isFlag = Boolean(flagged[q.number]);
                      const isCurrentGroup = group.id === g.id;

                      let btnCls =
                        'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400';
                      if (reviewMode) {
                        if (!ans) {
                          btnCls = 'bg-slate-100 border-slate-300 text-slate-500';
                        } else if (ans === q.correctKey) {
                          btnCls = 'bg-emerald-600 border-emerald-600 text-white';
                        } else {
                          btnCls = 'bg-rose-600 border-rose-600 text-white';
                        }
                      } else if (isFlag && mode === 'tryout') {
                        btnCls = 'bg-amber-500 border-amber-500 text-white';
                      } else if (ans) {
                        btnCls = 'bg-blue-600 border-blue-600 text-white';
                      }

                      return (
                        <button
                          key={q.number}
                          type="button"
                          onClick={() => jumpToQuestion(q.number)}
                          className={`h-11 rounded-xl border font-mono text-sm font-bold tabular-nums transition-colors cursor-pointer ${btnCls} ${
                            isCurrentGroup ? 'ring-2 ring-blue-300 ring-offset-1' : ''
                          }`}
                        >
                          {q.number}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Mobile Reset button accessible inside drawer */}
              <div className="pt-4 border-t border-slate-200 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setNavDrawerOpen(false);
                    onRequestReset();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Progres</span>
                </button>
              </div>
            </div>

            {/* Compact legend */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 grid grid-cols-2 gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-blue-600 inline-block" />
                <span>Terjawab</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-300 inline-block" />
                <span>Belum dijawab</span>
              </div>
              {mode === 'tryout' && !reviewMode && (
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-amber-500 inline-block" />
                  <span>Ragu-ragu</span>
                </div>
              )}
              {reviewMode && (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block" />
                    <span>Benar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-rose-600 inline-block" />
                    <span>Salah</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
