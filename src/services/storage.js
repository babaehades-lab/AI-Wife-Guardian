const PREFIX = 'ai-wife-guardian-';

export const LocalStorage = {

  // ذخیره اطلاعات
  save(key, data) {
    try {
      const storageKey = PREFIX + key;
      const jsonData = JSON.stringify(data);

      localStorage.setItem(storageKey, jsonData);

      return true;

    } catch (error) {
      console.error('Storage save error:', error);

      return false;
    }
  },

  // خواندن اطلاعات
  load(key, defaultValue = null) {
    try {
      const data = localStorage.getItem(PREFIX + key);

      if (data === null) {
        return defaultValue;
      }

      return JSON.parse(data);

    } catch (error) {
      console.error('Storage load error:', error);

      return defaultValue;
    }
  },

  // حذف یک مورد
  remove(key) {
    try {
      localStorage.removeItem(PREFIX + key);

      return true;

    } catch (error) {
      console.error('Storage remove error:', error);

      return false;
    }
  },

  // حذف تمام اطلاعات برنامه
  clearAll() {
    try {
      const keys = Object.keys(localStorage);

      keys.forEach(key => {
        if (key.startsWith(PREFIX)) {
          localStorage.removeItem(key);
        }
      });

      return true;

    } catch (error) {
      console.error('Storage clear error:', error);

      return false;
    }
  },

  // بررسی وجود اطلاعات
  exists(key) {
    try {
      return localStorage.getItem(PREFIX + key) !== null;

    } catch (error) {
      console.error('Storage check error:', error);

      return false;
    }
  },

  // دریافت حجم تقریبی اطلاعات برنامه
  getSize() {
    try {
      let total = 0;

      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(PREFIX)) {
          total += key.length;
          total += localStorage.getItem(key).length;
        }
      });

      return total;

    } catch (error) {
      console.error('Storage size error:', error);

      return 0;
    }
  }

};
