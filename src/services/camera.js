// Camera Service
// مدیریت دوربین جلو و پشت

export const CameraService = {

  stream: null,
  activeFacingMode: null,

  // بررسی پشتیبانی دوربین
  isSupported() {
    return (
      typeof navigator !== 'undefined' &&
      !!navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function'
    );
  },

  // شروع دوربین
  async startCamera(facingMode = 'user') {

    if (!this.isSupported()) {
      throw new Error(
        'دوربین در این مرورگر پشتیبانی نمی‌شود. از اتصال امن HTTPS استفاده کنید.'
      );
    }

    if (!['user', 'environment'].includes(facingMode)) {
      throw new Error('نوع دوربین معتبر نیست.');
    }

    this.stopCamera();

    try {

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: {
            ideal: facingMode
          },
          width: {
            ideal: 1280
          },
          height: {
            ideal: 720
          }
        },
        audio: false
      });

      this.stream = stream;
      this.activeFacingMode = facingMode;

      return stream;

    } catch (error) {

      console.error('Camera error:', error);

      const errors = {
        NotAllowedError:
          'اجازه دسترسی به دوربین داده نشده است.',

        NotFoundError:
          'دوربین مناسبی در دستگاه پیدا نشد.',

        NotReadableError:
          'دوربین در حال استفاده توسط برنامه دیگری است.',

        OverconstrainedError:
          'تنظیمات انتخاب‌شده دوربین پشتیبانی نمی‌شود.',

        SecurityError:
          'دسترسی امن به دوربین امکان‌پذیر نیست.'
      };

      throw new Error(
        errors[error.name] ||
        'خطایی هنگام راه‌اندازی دوربین رخ داد.'
      );

    }
  },

  // دوربین جلو
  async startFrontCamera() {
    return this.startCamera('user');
  },

  // دوربین پشت
  async startRearCamera() {
    return this.startCamera('environment');
  },

  // توقف دوربین
  stopCamera() {

    if (this.stream) {

      this.stream.getTracks().forEach(track => {
        track.stop();
      });

      this.stream = null;
    }

    this.activeFacingMode = null;
  },

  // دریافت جریان تصویر
  getStream() {
    return this.stream;
  },

  // وضعیت دوربین
  isActive() {
    return (
      this.stream !== null &&
      this.stream.getVideoTracks().some(
        track => track.readyState === 'live'
      )
    );
  },

  // دریافت نوع دوربین فعال
  getActiveFacingMode() {
    return this.activeFacingMode;
  },

  // دریافت مشخصات دوربین
  getCameraInfo() {

    if (!this.stream) {
      return null;
    }

    const track = this.stream.getVideoTracks()[0];

    return track ? track.getSettings() : null;
  }

};
