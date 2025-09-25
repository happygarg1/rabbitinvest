export const eventsKey = (email) => `events_${email}`;
export const remindersKey = (email) => `reminders_${email}`;

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getEvents(email) {
  return loadJSON(eventsKey(email), []);
}

export function saveEvents(email, events) {
  saveJSON(eventsKey(email), events);
}

export function getReminders(email) {
  return loadJSON(remindersKey(email), []);
}

export function saveReminders(email, reminders) {
  saveJSON(remindersKey(email), reminders);
}
