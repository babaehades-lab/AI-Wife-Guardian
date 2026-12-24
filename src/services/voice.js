export const VoiceService = {
recognition: null,

isSupported() {
return (
'SpeechRecognition' in window ||
'webkitSpeechRecognition' in window
);
},

startListening(onResult, onError) {
const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  onError?.('تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود.');
  return;
}

this.recognition = new SpeechRecognition();
this.recognition.lang = 'fa-IR';
this.recognition.continuous = false;
this.recognition.interimResults = false;

this.recognition.onresult = (event) => {
  const text = event.results[0][0].transcript;
  onResult?.(text);
};

this.recognition.onerror = (event) => {
  onError?.(event.error);
};

this.recognition.start();

},

stopListening() {
this.recognition?.stop();
},

speak(text, options = {}) {
if (!('speechSynthesis' in window)) {
return false;
}

window.speechSynthesis.cancel();

const utterance = new SpeechSynthesisUtterance(text);

utterance.lang = 'fa-IR';
utterance.rate = options.rate || 0.9;
utterance.pitch = options.pitch || 1;
utterance.volume = 1;

window.speechSynthesis.speak(utterance);

return true;

},

stopSpeaking() {
window.speechSynthesis.cancel();
}
};