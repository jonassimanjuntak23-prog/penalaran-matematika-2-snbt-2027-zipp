import React, { useEffect, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import {
  SpeechLang,
  SpeechState,
  isSpeechSupported,
  pauseSpeech,
  resumeSpeech,
  speakText,
  stopSpeech,
} from '../utils/speech';

interface AudioControlsProps {
  id: string;
  activeAudioId: string | null;
  onActivate: (id: string | null) => void;
  text: string;
  label: string;
  lang?: SpeechLang;
  compact?: boolean;
}

export const AudioControls: React.FC<AudioControlsProps> = ({
  id,
  activeAudioId,
  onActivate,
  text,
  label,
  lang = 'id-ID',
  compact = false,
}) => {
  const [state, setState] = useState<SpeechState>('idle');
  const supported = isSpeechSupported();

  // If another audio bar starts speaking, reset this bar visually to idle
  useEffect(() => {
    if (activeAudioId !== id && state !== 'idle') {
      setState('idle');
    }
  }, [activeAudioId, id, state]);

  if (!supported) {
    return null;
  }

  const handlePlay = () => {
    if (activeAudioId === id && state === 'paused') {
      resumeSpeech();
      setState('playing');
      return;
    }
    onActivate(id);
    setState('playing');
    const started = speakText(text, lang, () => {
      setState('idle');
      onActivate(null);
    });
    if (!started) {
      setState('idle');
      onActivate(null);
    }
  };

  const handlePause = () => {
    if (state === 'playing') {
      pauseSpeech();
      setState('paused');
    }
  };

  const handleStop = () => {
    stopSpeech();
    setState('idle');
    if (activeAudioId === id) {
      onActivate(null);
    }
  };

  const isPlaying = activeAudioId === id && state === 'playing';
  const isPaused = activeAudioId === id && state === 'paused';

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-blue-200/80 bg-blue-50/70 ${
        compact ? 'px-2 py-1' : 'px-2.5 py-1.5'
      }`}
      role="group"
      aria-label={`Narator audio: ${label}`}
    >
      <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-800 whitespace-nowrap pr-1">
        <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
        <span className="font-mono text-[10px] text-blue-600/90 uppercase">
          {lang === 'id-ID' ? 'ID' : 'EN'}
        </span>
      </span>

      <button
        type="button"
        onClick={handlePlay}
        aria-label={`Putar audio ${label}`}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
          isPlaying
            ? 'bg-blue-600 text-white'
            : 'bg-white text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white'
        }`}
      >
        <Play className="w-3 h-3 fill-current" aria-hidden="true" />
        <span>{isPaused ? 'Lanjut' : 'Play'}</span>
      </button>

      <button
        type="button"
        onClick={handlePause}
        disabled={!isPlaying}
        aria-label={`Jeda audio ${label}`}
        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <Pause className="w-3 h-3" aria-hidden="true" />
        <span className="hidden sm:inline">Pause</span>
      </button>

      <button
        type="button"
        onClick={handleStop}
        disabled={!isPlaying && !isPaused}
        aria-label={`Hentikan audio ${label}`}
        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold bg-white text-rose-700 border border-rose-200 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-rose-600"
      >
        <Square className="w-3 h-3 fill-current" aria-hidden="true" />
        <span className="hidden sm:inline">Stop</span>
      </button>
    </div>
  );
};
