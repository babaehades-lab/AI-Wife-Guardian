import { LocalStorage } from './storage.js';

const HISTORY_KEY = 'conversation-history';

export const ChatService = {
getHistory() {
return LocalStorage.load(HISTORY_KEY, []);
},

saveMessage(role, content) {
const history = this.getHistory();

const message = {
  id: Date.now(),
  role,
  content,
  timestamp: new Date().toISOString()
};

history.push(message);
LocalStorage.save(HISTORY_KEY, history);

return message;

},

clearHistory() {
LocalStorage.remove(HISTORY_KEY);
},

getLastMessages(limit = 50) {
return this.getHistory().slice(-limit);
}
};