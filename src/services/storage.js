const PREFIX = "ai-wife-guardian-";

export const LocalStorage = {
save(key, data) {
try {
localStorage.setItem(
PREFIX + key,
JSON.stringify(data)
);
return true;
} catch (error) {
console.error("Storage error:", error);
return false;
}
},

load(key, defaultValue = null) {
try {
const data = localStorage.getItem(PREFIX + key);
return data ? JSON.parse(data) : defaultValue;
} catch (error) {
console.error("Loading error:", error);
return defaultValue;
}
},

remove(key) {
localStorage.removeItem(PREFIX + key);
},

clearAll() {
Object.keys(localStorage)
.filter(key => key.startsWith(PREFIX))
.forEach(key => localStorage.removeItem(key));
}
};