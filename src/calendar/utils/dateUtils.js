import { MONTHS_RO } from "../calendarConfig";

/**
 * Returnează numărul de zile dintr-o lună.
 */
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Returnează ziua săptămânii (0=luni, 6=duminică) pentru prima zi a lunii.
 * JavaScript Date: 0=duminică, deci ajustăm la sistem european.
 */
export function getFirstDayOfMonth(year, month) {
  const day = new Date(year, month, 1).getDay();
  // Convertim: 0(dum)=6, 1(lun)=0, ..., 6(sâm)=5
  return day === 0 ? 6 : day - 1;
}

/**
 * Generează grila de zile pentru calendar lunar.
 * Returnează un array de obiecte: { date, dayNumber, isCurrentMonth, isToday }
 */
export function generateCalendarGrid(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const today = new Date();

  const cells = [];

  // Zile din luna precedentă (padding stânga)
  const prevMonthDays = getDaysInMonth(year, month - 1 < 0 ? 11 : month - 1);
  const prevYear = month === 0 ? year - 1 : year;
  const prevMonth = month === 0 ? 11 : month - 1;

  for (let i = firstDay - 1; i >= 0; i--) {
    const day = prevMonthDays - i;
    cells.push({
      date: new Date(prevYear, prevMonth, day),
      dayNumber: day,
      isCurrentMonth: false,
      isToday: false,
    });
  }

  // Zilele lunii curente
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    cells.push({
      date,
      dayNumber: d,
      isCurrentMonth: true,
      isToday:
        today.getFullYear() === year &&
        today.getMonth() === month &&
        today.getDate() === d,
    });
  }

  // Completăm cu zile din luna următoare până la 6 rânduri (42 celule)
  const remaining = 42 - cells.length;
  const nextYear = month === 11 ? year + 1 : year;
  const nextMonth = month === 11 ? 0 : month + 1;
  for (let d = 1; d <= remaining; d++) {
    cells.push({
      date: new Date(nextYear, nextMonth, d),
      dayNumber: d,
      isCurrentMonth: false,
      isToday: false,
    });
  }

  return cells;
}

/**
 * Formatează o dată ISO (YYYY-MM-DD) într-un string lizibil în română.
 */
export function formatDateRo(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS_RO[month - 1]} ${year}`;
}

/**
 * Returnează evenimentele pentru o anumită dată din array-ul de evenimente.
 * Evenimentele au câmpul `date` în format YYYY-MM-DD.
 */
export function getEventsForDate(events, date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const target = `${y}-${m}-${d}`;
  return events.filter((e) => e.date === target);
}

/**
 * Compară două date (doar an/lună/zi).
 */
export function isSameDay(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * Returnează { year, month } pentru luna curentă.
 */
export function getCurrentMonth() {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
}

/**
 * Navighează cu un număr de luni față de luna curentă.
 */
export function addMonths(year, month, delta) {
  let newMonth = month + delta;
  let newYear = year;
  while (newMonth < 0) {
    newMonth += 12;
    newYear -= 1;
  }
  while (newMonth > 11) {
    newMonth -= 12;
    newYear += 1;
  }
  return { year: newYear, month: newMonth };
}

/**
 * Filtrează evenimentele după categorii active.
 * Dacă nu e selectat niciun filtru, returnează toate.
 */
export function filterEventsByCategories(events, activeCategories) {
  if (!activeCategories || activeCategories.length === 0) return events;
  return events.filter((e) =>
    e.categories.some((cat) => activeCategories.includes(cat))
  );
}
