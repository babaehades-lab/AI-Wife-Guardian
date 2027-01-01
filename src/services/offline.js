import { LocalStorage } from './storage.js';

const OFFLINE_KEY = 'offline-settings';

const DEFAULT_SETTINGS = {
  enabled: true,
  localMemory: true,
  autoSave: true,
  syncWhenOnline: true,
  lastSync: null
};

export const OfflineService = {
  isSyncing: false,

  getSettings() {
    const saved = LocalStorage.load(OFFLINE_KEY, {});
    
    return {
      ...DEFAULT_SETTINGS,
      ...(saved && typeof saved === 'object' && !Array.isArray(saved)
        ? saved
        : {})
    };
  },

  updateSettings(settings = {}) {
    if (!settings || typeof settings !== 'object') {
      return this.getSettings();
    }

    const updated = {
      ...this.getSettings(),
      ...settings
    };

    LocalStorage.save(OFFLINE_KEY, updated);

    return updated;
  },

  isOnline() {
    return typeof navigator !== 'undefined'
      ? navigator.onLine
      : false;
  },

  isOffline() {
    return !this.isOnline();
  },

  async syncWhenConnected(syncFunction) {
    if (!this.isOnline()) return false;

    if (typeof syncFunction !== 'function') {
      return false;
    }

    if (this.isSyncing) return false;

    const settings = this.getSettings();

    if (!settings.enabled || !settings.syncWhenOnline) {
      return false;
    }

    this.isSyncing = true;

    try {
      await syncFunction();

      this.updateSettings({
        lastSync: new Date().toISOString()
      });

      return true;

    } catch (error) {
      console.error('Offline sync error:', error);
      return false;

    } finally {
      this.isSyncing = false;
    }
  },

  getLastSync() {
    return this.getSettings().lastSync;
  },

  resetSettings() {
    LocalStorage.save(OFFLINE_KEY, DEFAULT_SETTINGS);
    return this.getSettings();
  }
};
