// Persian Voice Service

export const VoiceService = {

  recognition: null,
  isListening: false,

  // بررسی پشتیبانی مرورگر
  isSupported() {
    return (
      typeof window !== 'undefined' &&
      (
        'SpeechRecognition' in window ||
        'webkitSpeechRecognition' in window
      )
    );
  },

  // بررسی پشتیبانی صدای خروجی
  isSpeechSupported() {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      'SpeechSynthesisUtterance' in window
    );
  },

  // شروع ضبط و تشخیص گفتار فارسی
  startListening(onResult, onError) {

    if (!this.isSupported()) {
      onError?.(
        'تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود.'
      );
      return false;
    }

    // جلوگیری از ایجاد چند ضبط هم‌زمان
    this.stopListening();

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    try {

      const recognition = new SpeechRecognition();

      this.recognition = recognition;

      recognition.lang = 'fa-IR';

      recognition.continuous = false;

      recognition.interimResults = false;

      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        if (this.recognition === recognition) {
          this.isListening = true;
        }
      };

      recognition.onresult = (event) => {

        const result = event.results[event.resultIndex];

        if (result && result.isFinal) {

          const text = result[0].transcript.trim();

          if (text) {
            onResult?.(text);
          }

        }

      };

      recognition.onerror = (event) => {

        this.isListening = false;

        const errors = {
          'not-allowed': 'اجازه دسترسی به میکروفون داده نشده است.',
          'no-speech': 'صدایی دریافت نشد.',
          'audio-capture': 'میکروفون در دسترس نیست.',
          'network': 'خطای اتصال شبکه رخ داده است.',
          'service-not-allowed': 'سرویس تشخیص گفتار اجازه فعالیت ندارد.',
          'aborted': 'ضبط متوقف شد.'
        };

        onError?.(
          errors[event.error] || event.error
        );

      };

      recognition.onend = () => {

        if (this.recognition === recognition) {
          this.isListening = false;
          this.recognition = null;
        }

      };

      recognition.start();

      return true;

    } catch (error) {

      this.isListening = false;
      this.recognition = null;

      onError?.(
        error.message || 'شروع ضبط صدا ناموفق بود.'
      );

      return false;

    }

  },

  // توقف ضبط
  stopListening() {

    if (!this.recognition) {
      this.isListening = false;
      return;
    }

    const recognition = this.recognition;

    this.recognition = null;
    this.isListening = false;

    try {
      recognition.stop();
    } catch (error) {
      console.warn('Recognition stop:', error);
    }

  },

  // تبدیل متن به صدای فارسی
  speak(text, options = {}) {

    if (!this.isSpeechSupported()) {
      return false;
    }

    if (typeof text !== 'string' || !text.trim()) {
      return false;
    }

    try {

      window.speechSynthesis.cancel();

      const utterance =
        new SpeechSynthesisUtterance(text.trim());

      utterance.lang = 'fa-IR';

      utterance.rate = options.rate ?? 0.9;

      utterance.pitch = options.pitch ?? 1;

      utterance.volume = Math.max(
        0,
        Math.min(1, options.volume ?? 1)
      );

      // انتخاب صدای فارسی در صورت وجود
      const voices =
        window.speechSynthesis.getVoices();

      const persianVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith('fa')
      );

      if (persianVoice) {
        utterance.voice = persianVoice;
      }

      window.speechSynthesis.speak(utterance);

      return true;

    } catch (error) {

      console.error('Speech error:', error);

      return false;

    }

  },

  // توقف پخش صدا
  stopSpeaking() {

    if (this.isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }

  },

  // دریافت صداهای نصب‌شده
  getAvailableVoices() {

    if (!this.isSpeechSupported()) {
      return [];
    }

    return window.speechSynthesis.getVoices();

  },

  // دریافت صداهای فارسی
  getPersianVoices() {

    return this.getAvailableVoices().filter(voice =>
      voice.lang.toLowerCase().startsWith('fa')
    );

  }

};
