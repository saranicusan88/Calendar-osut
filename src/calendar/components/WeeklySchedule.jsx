import { DAYS_RO } from "../calendarConfig";
import { Fragment } from "react";

const DAY_HEADERS = ["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"];

/**
 * Afișează orarul săptămânal într-un format tip tabel, cu zile pe coloane și ore pe rânduri.
 */
export default function WeeklySchedule({ meetings, onEventClick }) {
  const timeSlots = Array.from(new Set(meetings.map((meeting) => meeting.time))).sort((a, b) =>
    a.localeCompare(b),
  );

  const byDayAndTime = {};
  DAYS_RO.forEach((day) => {
    byDayAndTime[day] = {};
    timeSlots.forEach((time) => {
      byDayAndTime[day][time] = meetings.filter(
        (meeting) => meeting.day === day && meeting.time === time,
      );
    });
  });

  const hasMeetings = meetings.length > 0;
  const daysWithMeetings = DAYS_RO.filter((day) =>
    meetings.some((meeting) => meeting.day === day),
  ).length;

  return (
    <section
      className="weekly-schedule"
      id="panel-sedinte"
      role="tabpanel"
      aria-labelledby="tab-sedinte"
    >
      <h2 id="weekly-heading" className="section-heading">
        Ședințe săptămânale
      </h2>
      <p className="section-subtitle">
        Program recurent săptămânal al departamentelor, serviciilor și proiectelor.
      </p>

      {!hasMeetings && <div className="empty-state">Nu există ședințe programate.</div>}

      <div className="weekly-calendar-grid-container" role="table" aria-label="Orar săptămânal">
        <div className="weekly-calendar-weekdays" role="row">
          <div className="weekly-calendar-weekday weekly-calendar-weekday--time" aria-hidden="true">
            Ora
          </div>
          {DAY_HEADERS.map((day, idx) => (
            <div key={day} className="weekly-calendar-weekday" role="columnheader" aria-label={DAYS_RO[idx]}>
              {day}
            </div>
          ))}
        </div>

        <div className="weekly-calendar-grid" role="grid">
          {timeSlots.map((time) => (
            <Fragment key={time}>
              <div className="weekly-time-axis-cell" role="rowheader">
                {time}
              </div>
              {DAYS_RO.map((day) => {
                const slotMeetings = byDayAndTime[day][time];

                return (
                  <div
                    key={`${day}-${time}`}
                    className={[
                      "weekly-calendar-cell",
                      slotMeetings.length > 0 ? "weekly-calendar-cell--has-events" : "",
                    ].join(" ")}
                    role="gridcell"
                    aria-label={`${day} ${time}`}
                  >
                    {slotMeetings.length > 0 ? (
                      <ul className="calendar-cell-events">
                        {slotMeetings.map((meeting) => (
                          <li key={meeting.id}>
                            <button
                              className="calendar-event-pill"
                              onClick={() => onEventClick(meeting)}
                              aria-label={`${meeting.title}${meeting.time ? `, ${meeting.time}` : ""}`}
                            >
                              <span className="calendar-event-time">{meeting.time}</span>
                              <span className="calendar-event-name">{meeting.title}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="weekly-slot-placeholder" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>

      <p className="weekly-footnote" aria-live="polite">
        {meetings.length} ședințe, distribuite pe {daysWithMeetings} zile. Apasă pe un eveniment pentru detalii.
      </p>
    </section>
  );
}
