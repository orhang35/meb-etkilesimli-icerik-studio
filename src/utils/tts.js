export function isTtsSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking() {
  if (!isTtsSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakTurkish(text, onEnd) {
  if (!isTtsSupported() || !text) return;
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'tr-TR';
  utterance.rate = 0.95;

  const voices = window.speechSynthesis.getVoices();
  const trVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
  if (trVoice) {
    utterance.voice = trVoice;
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
}
