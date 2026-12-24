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
getSettings() {
return LocalStorage.load(OFFLINE_KEY, DEFAULT_SETTINGS);
},

updateSettings(settings) {
const updated = {
...this.getSettings(),
...settings
};

LocalStorage.save(OFFLINE_KEY, updated);
return updated;

},

isOnline() {
return navigator.onLine;
},

isOffline() {
return !navigator.onLine;
},

async syncWhenConnected(syncFunction) {
if (!navigator.onLine) {
return false;
}

if (typeof syncFunction !== 'function') {
  return false;
}

try {
  await syncFunction();

  this.updateSettings({
    lastSync: new Date().toISOString()
  });

  return true;
} catch (error) {
  console.error('Sync error:', error);
  return false;
}

}
};