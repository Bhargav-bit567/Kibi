const PREF_KEY = 'kibi_preferences';

function storageKey(userId) {
  return `kibi_preferences_${userId}`;
}

export function readPreferences(userId) {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem(storageKey(userId)) || localStorage.getItem(PREF_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function savePreferences(userId, preferences) {
  if (!userId) return;
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(preferences));
    localStorage.setItem(PREF_KEY, JSON.stringify(preferences));
  } catch {
    // Storage can fail in private mode; the API copy still works.
  }
}
