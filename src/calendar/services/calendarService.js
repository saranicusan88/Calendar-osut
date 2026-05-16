/**
 * calendarService.js
 *
 * Sursa centralizată de date pentru calendar.
 * În prezent importă din fișiere JSON locale.
 * Ulterior, funcțiile pot fi rescrise să folosească fetch() din API/backend
 * fără a fi necesare modificări în componente.
 */

import weeklyMeetings from "../data/weeklyMeetings.json";
import osutEvents from "../data/osutEvents.json";
import activities from "../data/activities.json";

const STORAGE_KEYS = {
  meetings: "calendar-osut-meetings-extra",
  osut: "calendar-osut-osut-extra",
  activities: "calendar-osut-activities-extra",
};

function canUseStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

function getStoredItems(type) {
  if (!canUseStorage()) return [];
  const key = STORAGE_KEYS[type];
  if (!key) return [];

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setStoredItems(type, items) {
  if (!canUseStorage()) return;
  const key = STORAGE_KEYS[type];
  if (!key) return;
  window.localStorage.setItem(key, JSON.stringify(items));
}

export function addCalendarItem(type, item) {
  const current = getStoredItems(type);
  const updated = [...current, item];
  setStoredItems(type, updated);
  return item;
}

/**
 * Returnează toate ședințele săptămânale.
 * @returns {Array}
 */
export function getWeeklyMeetings() {
  return [...weeklyMeetings, ...getStoredItems("meetings")];
}

/**
 * Returnează toate evenimentele OSUT.
 * @returns {Array}
 */
export function getOsutEvents() {
  return [...osutEvents, ...getStoredItems("osut")];
}

/**
 * Returnează toate activitățile.
 * @returns {Array}
 */
export function getActivities() {
  return [...activities, ...getStoredItems("activities")];
}

/**
 * Exemplu pentru viitor – înlocuiește cu fetch real:
 *
 * export async function getActivities() {
 *   const res = await fetch("/api/activities");
 *   return res.json();
 * }
 */
