
let utterance: SpeechSynthesisUtterance | null = null;

const langMap: Record<string, string> = {
    en: 'en-US',
    hi: 'hi-IN',
    kn: 'kn-IN'
};

export const speak = (text: string, lang: string = 'en') => {
  // If speech is already in progress, cancel it to prevent overlapping.
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }

  utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langMap[lang] || 'en-US';
  utterance.rate = 0.9; // A slightly slower, clearer pace
  speechSynthesis.speak(utterance);
};

export const cancelSpeech = () => {
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }
};