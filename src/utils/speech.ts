/**
 * Narator Audio Multibahasa berbasis Web Speech API (Browser Native).
 * - Mendukung Bahasa Indonesia (id-ID) dan Inggris (en-US) secara otomatis.
 * - Tidak pernah autoplay tanpa perintah pengguna.
 * - Mengonversi simbol matematika menjadi pelafalan alami yang mudah dipahami.
 */

export type SpeechLang = 'id-ID' | 'en-US';

export type SpeechState = 'idle' | 'playing' | 'paused';

let activeUtteranceId = 0;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/**
 * Membersihkan sintaks markdown/LaTeX tersisa menjadi pelafalan alami Bahasa Indonesia.
 */
export function verbalizeMathForSpeech(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, ' ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 per $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'akar $1')
    .replace(/\\times/g, ' kali ')
    .replace(/\\div/g, ' dibagi ')
    .replace(/\\Rightarrow/g, ' maka ')
    .replace(/\\neq/g, ' tidak sama dengan ')
    .replace(/\\le/g, ' kurang dari atau sama dengan ')
    .replace(/\\approx/g, ' sekitar ')
    .replace(/\\bar\{S\}/g, ' rata-rata S ')
    .replace(/\\sigma/g, ' simpangan baku ')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\dots/g, ' dan seterusnya ')
    .replace(/\\left|\\right/g, '')
    .replace(/\\;|\\,/g, ' ')
    .replace(/\^\{([^}]+)\}/g, ' pangkat $1 ')
    .replace(/\^(\d+)/g, ' pangkat $1 ')
    .replace(/hm²|hm\^2/gi, 'hektometer persegi')
    .replace(/m²|m\^2/gi, 'meter persegi')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickBestVoice(lang: SpeechLang): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const prefix = lang === 'id-ID' ? 'id' : 'en';
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const partial = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  return partial ?? null;
}

/**
 * Splits text marked with [[en:...]] tags so English phrases can be read with an English voice.
 */
function splitByLanguage(text: string, defaultLang: SpeechLang): Array<{ text: string; lang: SpeechLang }> {
  const regex = /\[\[en:(.*?)\]\]/g;
  const segments: Array<{ text: string; lang: SpeechLang }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const chunk = text.slice(lastIndex, match.index).trim();
      if (chunk) segments.push({ text: chunk, lang: defaultLang });
    }
    if (match[1].trim()) {
      segments.push({ text: match[1].trim(), lang: 'en-US' });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    const rest = text.slice(lastIndex).trim();
    if (rest) segments.push({ text: rest, lang: defaultLang });
  }

  return segments.length ? segments : [{ text, lang: defaultLang }];
}

export function stopSpeech(): void {
  activeUtteranceId += 1;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function pauseSpeech(): void {
  if (isSpeechSupported() && window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();
  }
}

export function resumeSpeech(): void {
  if (isSpeechSupported() && window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
}

export function speakText(
  rawText: string,
  defaultLang: SpeechLang = 'id-ID',
  onEnd?: () => void
): boolean {
  if (!isSpeechSupported()) return false;

  stopSpeech();
  const currentId = activeUtteranceId;
  const cleaned = verbalizeMathForSpeech(rawText);
  if (!cleaned) return false;

  const segments = splitByLanguage(cleaned, defaultLang);

  const speakSegment = (index: number) => {
    if (currentId !== activeUtteranceId) return;
    if (index >= segments.length) {
      onEnd?.();
      return;
    }

    const seg = segments[index];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    utterance.lang = seg.lang;
    utterance.rate = seg.lang === 'id-ID' ? 0.96 : 0.98;
    utterance.pitch = 1.0;

    const voice = pickBestVoice(seg.lang);
    if (voice) utterance.voice = voice;

    utterance.onend = () => speakSegment(index + 1);
    utterance.onerror = () => {
      if (currentId === activeUtteranceId) onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  };

  speakSegment(0);
  return true;
}
