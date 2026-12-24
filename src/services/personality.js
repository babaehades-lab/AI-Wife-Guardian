import { LocalStorage } from './storage.js';

const PERSONALITY_KEY = 'character-personality';

const DEFAULT_PERSONALITY = {
name: 'AI Companion',
language: 'fa',
tone: 'natural',
communicationStyle: 'friendly',
emotionalExpression: true,
remembersPreferences: true,
respectsBoundaries: true,
responseLanguage: 'Persian'
};

export const PersonalityService = {
getPersonality() {
return LocalStorage.load(
PERSONALITY_KEY,
DEFAULT_PERSONALITY
);
},

updatePersonality(settings) {
const current = this.getPersonality();

const updated = {
  ...current,
  ...settings
};

LocalStorage.save(PERSONALITY_KEY, updated);

return updated;

},

resetPersonality() {
LocalStorage.save(
PERSONALITY_KEY,
DEFAULT_PERSONALITY
);

return DEFAULT_PERSONALITY;

}
};