import { MONTHS_RO } from "../calendarConfig";
import {
  generateCalendarGrid,
  getEventsForDate,
  getCurrentMonth,
  addMonths,
} from "../utils/dateUtils";
import EventBadge from "./EventBadge";
import { getCategoryGroup, categoryGroupColors } from "../calendarConfig";

const WEEK_HEADERS = ["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"];

/**
 * Calendar lunar generic – folosit atât pentru OSUT cât și pentru Activități.
 */
export default function MonthlyCalendar({
  events,
  year,
  month,
  onMonthChange,
  onEventClick,
  panelId,
  tabId,
  heading,
  subtitle,
}) {
  const cells = generateCalendarGrid(year, month);
  const { year: todayYear, month: todayMonth } = getCurrentMonth();

  function goToPrev() {
    const { year: y, month: m } = addMonths(year, month, -1);
    onMonthChange(y, m);
  }

  function goToNext() {
    const { year: y, month: m } = addMonths(year, month, 1);
    onMonthChange(y, m);
  }

  function goToToday() {
    onMonthChange(todayYear, todayMonth);
  }

  const isToday = year === todayYear && month === todayMonth;

  return (
    <section
      className="monthly-calendar"
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
    >
      <div className="monthly-header">
        <div className="monthly-header-left">
          <h2 className="section-heading">{heading}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
        <div className="monthly-nav" role="group" aria-label="Navigare lună">
          <button
            className="monthly-nav-btn"
            onClick={goToPrev}
            aria-label="Luna precedentă"
          >
            ‹
          </button>
          <span className="monthly-current-month" aria-live="polite">
            {MONTHS_RO[month]} {year}
          </span>
          <button
            className="monthly-nav-btn"
            onClick={goToNext}
            aria-label="Luna următoare"
          >
            ›
          </button>
          {!isToday && (
            <button className="monthly-today-btn" onClick={goToToday}>
              Astăzi
            </button>
          )}
        </div>
      </div>

      <div className="calendar-grid-container">
        {/* Antet zile săptămână */}
        <div className="calendar-weekdays" role="row">
          {WEEK_HEADERS.map((d) => (
            <div key={d} className="calendar-weekday" role="columnheader" aria-label={d}>
              {d}
            </div>
          ))}
        </div>

        {/* Grid zile */}
        <div className="calendar-grid" role="grid">
          {cells.map((cell, idx) => {
            const dayEvents = cell.isCurrentMonth
              ? getEventsForDate(events, cell.date)
              : [];

            return (
              <div
                key={idx}
                className={[
                  "calendar-cell",
                  !cell.isCurrentMonth ? "calendar-cell--outside" : "",
                  cell.isToday ? "calendar-cell--today" : "",
                  dayEvents.length > 0 ? "calendar-cell--has-events" : "",
                ].join(" ")}
                role="gridcell"
                aria-label={cell.isCurrentMonth ? `${cell.dayNumber} ${MONTHS_RO[month]}` : undefined}
              >
                <span className="calendar-cell-day">{cell.dayNumber}</span>
                {dayEvents.length > 0 && (
                  <ul className="calendar-cell-events">
                    {dayEvents.map((ev) => {
                      const group = getCategoryGroup(ev.categories?.[0] || "");
                      const colors = categoryGroupColors[group] || categoryGroupColors["tip"];
                      return (
                        <li key={ev.id}>
                          <button
                            className="calendar-event-pill"
                            style={{
                              backgroundColor: colors.bg,
                              color: colors.text,
                              borderLeft: `3px solid ${colors.border}`,
                            }}
                            onClick={() => onEventClick(ev)}
                            aria-label={`${ev.title}${ev.time ? `, ${ev.time}` : ""}`}
                          >
                            {ev.time && (
                              <span className="calendar-event-time">{ev.time}</span>
                            )}
                            <span className="calendar-event-name">{ev.title}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
