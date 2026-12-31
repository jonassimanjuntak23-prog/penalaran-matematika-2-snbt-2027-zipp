import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Flag,
  Lightbulb,
  X,
  Zap,
} from 'lucide-react';
import { OptionKey, Question } from '../types';
import { MathText } from './MathText';
import { AudioControls } from './AudioControls';

interface QuestionCardProps {
  question: Question;
  selectedKey?: OptionKey;
  tableDraft?: (boolean | null)[];
  isFlagged: boolean;
  mode: 'latihan' | 'tryout';
  reviewMode: boolean; // True after Try Out submitted
  activeAudioId: string | null;
  onActivateAudio: (id: string | null) => void;
  onSelectAnswer: (questionNumber: number, key: OptionKey) => void;
  onToggleTableRow: (questionNumber: number, rowIndex: number, value: boolean) => void;
  onToggleFlag: (questionNumber: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedKey,
  tableDraft,
  isFlagged,
  mode,
  reviewMode,
  activeAudioId,
  onActivateAudio,
  onSelectAnswer,
  onToggleTableRow,
  onToggleFlag,
}) => {
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [explanationTab, setExplanationTab] = useState<'formal' | 'kilat'>('formal');

  const canRevealAnswer = mode === 'latihan' || reviewMode;
  const isAnswered = Boolean(selectedKey);
  const isCorrect = selectedKey === question.correctKey;
  const showFeedback = (mode === 'latihan' && isAnswered) || reviewMode;

  // Derive table cell states: if an A-E option is selected, mirror its pattern; else use draft
  const tableValues: (boolean | null)[] = question.tableStatements
    ? selectedKey && question.tableChoicePatterns?.[selectedKey]
      ? [...question.tableChoicePatterns[selectedKey]]
      : tableDraft ?? question.tableStatements.map(() => null)
    : [];

  const fullOptionsNarration = question.options.map((o) => o.spoken).join('. ');
  const questionNarration = `${question.spokenPrompt} Pilihan jawaban: ${fullOptionsNarration}.`;

  return (
    <article
      id={`soal-${question.number}`}
      className="energy-border-card scroll-mt-24"
      aria-label={`Soal nomor ${question.number}`}
    >
      <div className="energy-border-inner p-4 sm:p-6">
        {/* Card header row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center justify-center min-w-[2.25rem] h-8 px-2.5 rounded-lg bg-blue-600 text-white text-sm font-bold font-mono tabular-nums">
              {question.number}
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{question.topic}</span>
              <span aria-hidden="true">·</span>
              <span>{question.difficultyLabel}</span>
              {question.format === 'ya_tidak_table_pg' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-indigo-700">Tabel Ya / Tidak</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Show status text only when feedback allowed */}
            {showFeedback && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap ${
                  !isAnswered
                    ? 'text-slate-500'
                    : isCorrect
                    ? 'text-emerald-700'
                    : 'text-rose-700'
                }`}
              >
                {!isAnswered ? (
                  'Belum dijawab'
                ) : isCorrect ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Benar
                  </>
                ) : (
                  <>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    Belum tepat (Kunci {question.correctKey})
                  </>
                )}
              </span>
            )}

            {/* Ragu-ragu flag button for Try Out */}
            {mode === 'tryout' && !reviewMode && (
              <button
                type="button"
                onClick={() => onToggleFlag(question.number)}
                aria-pressed={isFlagged}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500 ${
                  isFlagged
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isFlagged ? 'Ragu-ragu' : 'Tandai Ragu'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Question prompt */}
        <div className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-800">
          <MathText text={question.prompt} />
        </div>

        {/* Audio narrator for Question & Options */}
        <div className="mt-3">
          <AudioControls
            id={`q-${question.number}`}
            activeAudioId={activeAudioId}
            onActivate={onActivateAudio}
            text={questionNarration}
            label={`Soal ${question.number}`}
            compact
          />
        </div>

        {/* Interactive Ya/Tidak Table for Q6 & Q14 (100% faithful to PDF format!) */}
        {question.format === 'ya_tidak_table_pg' && question.tableStatements && (
          <div className="mt-4 overflow-x-auto thin-scroll rounded-xl border border-slate-200">
            <table className="w-full text-sm border-collapse min-w-[300px]">
              <thead>
                <tr className="bg-blue-50/90 text-slate-800 border-b border-slate-200">
                  <th className="py-2.5 px-3 text-left font-semibold">Pernyataan</th>
                  <th className="py-2.5 px-3 text-center font-semibold w-16 sm:w-20">Ya</th>
                  <th className="py-2.5 px-3 text-center font-semibold w-16 sm:w-20">Tidak</th>
                </tr>
              </thead>
              <tbody>
                {question.tableStatements.map((stmt, rIdx) => {
                  const currentVal = tableValues[rIdx];
                  const showRowCheck = showFeedback;
                  const rowIsCorrect = currentVal === stmt.correct;

                  return (
                    <tr
                      key={stmt.id}
                      className={`border-b last:border-b-0 border-slate-200 transition-colors ${
                        showRowCheck
                          ? rowIsCorrect
                            ? 'bg-emerald-50/50'
                            : 'bg-rose-50/40'
                          : 'bg-white hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="py-3 px-3 text-slate-800 leading-snug">
                        <div className="flex items-start justify-between gap-2">
                          <MathText text={stmt.text} />
                          {showRowCheck && (
                            <span
                              className={`text-[11px] font-bold whitespace-nowrap shrink-0 mt-0.5 ${
                                rowIsCorrect ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              ({stmt.correct ? 'Ya' : 'Tidak'})
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center">
                        <button
                          type="button"
                          disabled={reviewMode}
                          aria-label={`Pernyataan ${rIdx + 1} soal ${question.number}: Ya`}
                          aria-pressed={currentVal === true}
                          onClick={() => onToggleTableRow(question.number, rIdx, true)}
                          className={`w-9 h-9 rounded-lg inline-flex items-center justify-center border font-bold text-xs transition-colors cursor-pointer disabled:cursor-default ${
                            currentVal === true
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-white border-slate-300 text-slate-400 hover:border-blue-400 hover:text-blue-600'
                          }`}
                        >
                          {currentVal === true ? <Check className="w-4 h-4" /> : 'Ya'}
                        </button>
                      </td>
                      <td className="py-3 px-2 text-center">
                        <button
                          type="button"
                          disabled={reviewMode}
                          aria-label={`Pernyataan ${rIdx + 1} soal ${question.number}: Tidak`}
                          aria-pressed={currentVal === false}
                          onClick={() => onToggleTableRow(question.number, rIdx, false)}
                          className={`w-9 h-9 rounded-lg inline-flex items-center justify-center border font-bold text-xs transition-colors cursor-pointer disabled:cursor-default ${
                            currentVal === false
                              ? 'bg-rose-600 border-rose-600 text-white'
                              : 'bg-white border-slate-300 text-slate-400 hover:border-rose-400 hover:text-rose-600'
                          }`}
                        >
                          {currentVal === false ? <Check className="w-4 h-4" /> : 'Tdk'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Multiple choice options A–E */}
        <div
          className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
          role="radiogroup"
          aria-label={`Pilihan jawaban soal ${question.number}`}
        >
          {question.options.map((opt) => {
            const isSelected = selectedKey === opt.key;
            const isKeyOption = opt.key === question.correctKey;

            let optionStyle =
              'bg-slate-50/70 border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/60';
            let badgeStyle = 'bg-white border-slate-300 text-slate-700';

            if (showFeedback) {
              if (isKeyOption) {
                optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                badgeStyle = 'bg-emerald-600 border-emerald-600 text-white';
              } else if (isSelected && !isKeyOption) {
                optionStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                badgeStyle = 'bg-rose-600 border-rose-600 text-white';
              }
            } else if (isSelected) {
              optionStyle = 'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600/30';
              badgeStyle = 'bg-blue-600 border-blue-600 text-white';
            }

            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={reviewMode}
                onClick={() => onSelectAnswer(question.number, opt.key)}
                className={`w-full min-h-[48px] text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-blue-600 ${optionStyle}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg border text-xs font-bold font-mono flex items-center justify-center shrink-0 transition-colors ${badgeStyle}`}
                >
                  {opt.key}
                </span>
                <span className="text-[15px] leading-snug">
                  <MathText text={opt.label} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Exact-position BUKA PEMBAHASAN button (locked during live Try Out) */}
        {canRevealAnswer ? (
          <div className="mt-5 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setExplanationOpen((prev) => !prev)}
              aria-expanded={explanationOpen}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600 ${
                explanationOpen
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{explanationOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
              {explanationOpen ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            {explanationOpen && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden">
                {/* Dual-approach tab bar */}
                <div className="flex items-center justify-between flex-wrap gap-2 p-2 bg-white border-b border-slate-200">
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100">
                    <button
                      type="button"
                      onClick={() => setExplanationTab('formal')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        explanationTab === 'formal'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Pembahasan Formal
                    </button>
                    <button
                      type="button"
                      onClick={() => setExplanationTab('kilat')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        explanationTab === 'kilat'
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                      Pembahasan Kilat
                    </button>
                  </div>

                  <span className="text-xs font-bold text-emerald-700 px-2">
                    Kunci Jawaban: {question.correctKey}
                  </span>
                </div>

                {/* Distinct color-coded body for Formal vs Kilat */}
                {explanationTab === 'formal' ? (
                  <div className="p-4 sm:p-5 bg-indigo-50/55 text-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <p className="text-sm font-semibold text-indigo-950">
                        <MathText text={question.formal.summary} />
                      </p>
                      <AudioControls
                        id={`q-${question.number}-formal`}
                        activeAudioId={activeAudioId}
                        onActivate={onActivateAudio}
                        text={question.formal.spoken}
                        label="Audio Formal"
                        compact
                      />
                    </div>
                    <ol className="space-y-2.5 text-[14.5px] leading-relaxed list-decimal list-inside">
                      {question.formal.steps.map((step, i) => (
                        <li key={i} className="text-slate-800">
                          <MathText text={step} />
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : (
                  <div className="p-4 sm:p-5 bg-amber-50/75 text-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <p className="text-sm font-semibold text-amber-950">
                        <MathText text={question.kilat.summary} />
                      </p>
                      <AudioControls
                        id={`q-${question.number}-kilat`}
                        activeAudioId={activeAudioId}
                        onActivate={onActivateAudio}
                        text={question.kilat.spoken}
                        label="Audio Kilat"
                        compact
                      />
                    </div>
                    <ul className="space-y-2.5 text-[14.5px] leading-relaxed list-disc list-inside">
                      {question.kilat.steps.map((step, i) => (
                        <li key={i} className="text-slate-800">
                          <MathText text={step} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
            Pembahasan dan kunci jawaban dikunci selama Mode Try Out dan terbuka setelah ujian dikumpulkan.
          </div>
        )}
      </div>
    </article>
  );
};
