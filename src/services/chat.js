import { LocalStorage } from './storage.js';

const HISTORY_KEY = 'conversation-history';
const MAX_HISTORY = 500;

export const ChatService = {

  // دریافت تاریخچه مکالمات
  getHistory() {
    const history = LocalStorage.load(HISTORY_KEY, []);

    return Array.isArray(history) ? history : [];
  },

  // ذخیره پیام جدید
  saveMessage(role, content) {

    if (typeof content !== 'string' || !content.trim()) {
      throw new Error('متن پیام معتبر نیست.');
    }

    if (!['user', 'assistant'].includes(role)) {
      throw new Error('نوع پیام معتبر نیست.');
    }

    const history = this.getHistory();

    const message = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      role,
      content: content.trim(),
      timestamp: new Date().toISOString()
    };

    history.push(message);

    // محدود کردن تعداد پیام‌های ذخیره‌شده
    const updatedHistory = history.slice(-MAX_HISTORY);

    LocalStorage.save(HISTORY_KEY, updatedHistory);

    return message;
  },

  // پاک کردن تاریخچه
  clearHistory() {
    LocalStorage.remove(HISTORY_KEY);
  },

  // دریافت آخرین پیام‌ها
  getLastMessages(limit = 50) {

    const safeLimit = Math.max(
      0,
      Math.min(500, Number(limit) || 0)
    );

    return this.getHistory().slice(-safeLimit);
  },

  // دریافت تعداد پیام‌ها
  getMessageCount() {
    return this.getHistory().length;
  },

  // دریافت آخرین پیام
  getLastMessage() {
    const history = this.getHistory();

    return history.length
      ? history[history.length - 1]
      : null;
  }

};
