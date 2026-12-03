// Clean, accessible client-side speech synthesis helper for NavPankh opportunities

export function speakText(text: string, language: string = 'English') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Map application language to BCP 47 language code
  switch (language) {
    case 'हिन्दी':
      utterance.lang = 'hi-IN';
      break;
    case 'தமிழ்':
      utterance.lang = 'ta-IN';
      break;
    case 'বাংলা':
      utterance.lang = 'bn-IN';
      break;
    default:
      utterance.lang = 'en-IN';
      break;
  }

  utterance.rate = 0.95; // Slightly slower for enhanced clarity for cognitive accessibility
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeaking(): boolean {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    return window.speechSynthesis.speaking;
  }
  return false;
}
