import { useEffect, useMemo, useState } from 'react';
import { ALL_QUESTIONS, TOTAL_EXAM_SECONDS, getQuestionByNumber } from './data/questions';
import { AppMode, OptionKey, SavedProgress } from './types';
import { calculateIrtResult } from './utils/irt';
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { stopSpeech } from './utils/speech';
import { CoverView } from './components/CoverView';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ResultsView } from './components/ResultsView';
import { ConfirmModal } from './components/ConfirmModal';

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => {
    const loaded = loadProgress();
    // Support ?autostart=1 or ?mode=latihan|tryout for direct entry
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1' || params.get('mode') === 'latihan') {
        return { ...loaded, activeMode: 'latihan' };
      }
      if (params.get('mode') === 'tryout') {
        return { ...loaded, activeMode: 'tryout', tryoutStarted: true };
      }
    }
    return loaded;
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [timeUpNoticeOpen, setTimeUpNoticeOpen] = useState(false);

  // Auto-save progress on every state change
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Listen to browser fullscreen change events
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Countdown timer in active Try Out mode
  useEffect(() => {
    if (progress.activeMode !== 'tryout' || progress.tryoutSubmitted) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.activeMode !== 'tryout' || prev.tryoutSubmitted) return prev;
        if (prev.tryoutRemainingSec <= 1) {
          setTimeUpNoticeOpen(true);
          return {
            ...prev,
            tryoutRemainingSec: 0,
            tryoutSubmitted: true,
            activeMode: 'hasil',
          };
        }
        return { ...prev, tryoutRemainingSec: prev.tryoutRemainingSec - 1 };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [progress.activeMode, progress.tryoutSubmitted]);

  // Stop audio when changing top-level view
  useEffect(() => {
    stopSpeech();
  }, [progress.activeMode]);

  const handleToggleFullscreen = () => {
    const docEl = document.documentElement;
    if (!document.fullscreenElement) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {
          // Graceful fallback in sandboxed iframes where fullscreen may be blocked
          setIsFullscreen(true);
        });
      } else {
        setIsFullscreen(true);
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => setIsFullscreen(false));
    } else {
      setIsFullscreen(false);
    }
  };

  const handleStartLatihan = () => {
    setProgress((prev) => ({
      ...prev,
      activeMode: 'latihan',
    }));
  };

  const handleStartTryout = () => {
    setProgress((prev) => ({
      ...prev,
      activeMode: prev.tryoutSubmitted ? 'hasil' : 'tryout',
      tryoutStarted: true,
      tryoutRemainingSec:
        prev.tryoutRemainingSec > 0 ? prev.tryoutRemainingSec : TOTAL_EXAM_SECONDS,
    }));
  };

  const handleSelectAnswer = (questionNumber: number, key: OptionKey) => {
    const q = getQuestionByNumber(questionNumber);
    setProgress((prev) => {
      const nextDrafts = { ...prev.tableDrafts };
      if (q?.tableChoicePatterns?.[key]) {
        nextDrafts[questionNumber] = [...q.tableChoicePatterns[key]];
      }
      return {
        ...prev,
        answers: { ...prev.answers, [questionNumber]: key },
        tableDrafts: nextDrafts,
      };
    });
  };

  const handleToggleTableRow = (questionNumber: number, rowIndex: number, value: boolean) => {
    const q = getQuestionByNumber(questionNumber);
    if (!q?.tableStatements || !q.tableChoicePatterns) return;

    setProgress((prev) => {
      const currentAns = prev.answers[questionNumber];
      const baseDraft: (boolean | null)[] = currentAns
        ? [...q.tableChoicePatterns![currentAns]]
        : prev.tableDrafts[questionNumber]
        ? [...prev.tableDrafts[questionNumber]]
        : q.tableStatements!.map(() => null);

      baseDraft[rowIndex] = value;

      // Sync bidirectionally with matching A-E choice if all 3 rows match a pattern
      let matchedKey: OptionKey | undefined;
      for (const [k, pattern] of Object.entries(q.tableChoicePatterns!) as [
        OptionKey,
        [boolean, boolean, boolean]
      ][]) {
        if (
          baseDraft[0] === pattern[0] &&
          baseDraft[1] === pattern[1] &&
          baseDraft[2] === pattern[2]
        ) {
          matchedKey = k;
          break;
        }
      }

      const nextAnswers = { ...prev.answers };
      if (matchedKey) {
        nextAnswers[questionNumber] = matchedKey;
      } else {
        delete nextAnswers[questionNumber];
      }

      return {
        ...prev,
        answers: nextAnswers,
        tableDrafts: { ...prev.tableDrafts, [questionNumber]: baseDraft },
      };
    });
  };

  const handleToggleFlag = (questionNumber: number) => {
    setProgress((prev) => ({
      ...prev,
      flagged: {
        ...prev.flagged,
        [questionNumber]: !prev.flagged[questionNumber],
      },
    }));
  };

  const handleConfirmReset = () => {
    stopSpeech();
    clearProgress();
    setProgress(createInitialProgress());
    setResetModalOpen(false);
    setSubmitModalOpen(false);
  };

  const handleConfirmSubmit = () => {
    stopSpeech();
    setSubmitModalOpen(false);
    setProgress((prev) => ({
      ...prev,
      tryoutSubmitted: true,
      activeMode: 'hasil',
    }));
  };

  const irtResult = useMemo(
    () => calculateIrtResult(ALL_QUESTIONS, progress.answers),
    [progress.answers]
  );

  const answeredCount = Object.keys(progress.answers).length;
  const hasSavedSession = answeredCount > 0 || progress.tryoutStarted;
  const currentMode: AppMode = progress.activeMode;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {currentMode === 'cover' && (
        <CoverView
          answeredCount={answeredCount}
          totalQuestions={ALL_QUESTIONS.length}
          hasSavedSession={hasSavedSession}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onStartLatihan={handleStartLatihan}
          onStartTryout={handleStartTryout}
          onRequestReset={() => setResetModalOpen(true)}
        />
      )}

      {(currentMode === 'latihan' || currentMode === 'tryout') && (
        <ExamWorkspace
          mode={currentMode}
          reviewMode={currentMode === 'tryout' && progress.tryoutSubmitted}
          currentSlideIndex={progress.currentSlideIndex}
          answers={progress.answers}
          flagged={progress.flagged}
          tableDrafts={progress.tableDrafts}
          tryoutRemainingSec={progress.tryoutRemainingSec}
          isFullscreen={isFullscreen}
          onSelectSlide={(idx) =>
            setProgress((prev) => ({ ...prev, currentSlideIndex: idx }))
          }
          onSelectAnswer={handleSelectAnswer}
          onToggleTableRow={handleToggleTableRow}
          onToggleFlag={handleToggleFlag}
          onToggleFullscreen={handleToggleFullscreen}
          onGoHome={() =>
            setProgress((prev) => ({ ...prev, activeMode: 'cover' }))
          }
          onRequestReset={() => setResetModalOpen(true)}
          onRequestSubmit={() => setSubmitModalOpen(true)}
          onViewResults={() =>
            setProgress((prev) => ({ ...prev, activeMode: 'hasil' }))
          }
        />
      )}

      {currentMode === 'hasil' && (
        <ResultsView
          result={irtResult}
          onReviewSolutions={() =>
            setProgress((prev) => ({
              ...prev,
              activeMode: prev.tryoutSubmitted ? 'tryout' : 'latihan',
              currentSlideIndex: 0,
            }))
          }
          onBackHome={() =>
            setProgress((prev) => ({ ...prev, activeMode: 'cover' }))
          }
          onRequestReset={() => setResetModalOpen(true)}
        />
      )}

      {/* Reset Progress Confirmation Modal */}
      <ConfirmModal
        open={resetModalOpen}
        title="Reset seluruh progres?"
        description="Semua jawaban yang tersimpan, penanda ragu-ragu, dan sisa waktu try out akan dihapus permanen. Aplikasi akan kembali ke kondisi awal."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalOpen(false)}
      />

      {/* Finish Try Out Confirmation Modal */}
      <ConfirmModal
        open={submitModalOpen}
        title="Kumpulkan Try Out sekarang?"
        description={`Kamu sudah menjawab ${answeredCount} dari ${ALL_QUESTIONS.length} soal. Setelah dikumpulkan, skor estimasi IRT (200–800) serta pembahasan formal dan kilat akan langsung terbuka.`}
        confirmLabel="Ya, Kumpulkan"
        cancelLabel="Cek Lagi"
        variant="primary"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setSubmitModalOpen(false)}
      />

      {/* Time Up Notification */}
      <ConfirmModal
        open={timeUpNoticeOpen}
        title="Waktu Try Out Berakhir"
        description="Waktu pengerjaan 42,5 menit telah habis dan jawabanmu otomatis dikumpulkan. Kamu sekarang dapat melihat estimasi skor IRT dan membuka pembahasan."
        confirmLabel="Lihat Hasil"
        cancelLabel="Tutup"
        variant="primary"
        onConfirm={() => setTimeUpNoticeOpen(false)}
        onCancel={() => setTimeUpNoticeOpen(false)}
      />
    </div>
  );
}
