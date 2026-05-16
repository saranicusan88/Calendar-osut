import { useState } from "react";
import CalendarTabs from "./components/CalendarTabs";
import WeeklySchedule from "./components/WeeklySchedule";
import MonthlyCalendar from "./components/MonthlyCalendar";
import CalendarFilters from "./components/CalendarFilters";
import EventModal from "./components/EventModal";
import AdminEventModal from "./components/AdminEventModal";
import {
  getWeeklyMeetings,
  getOsutEvents,
  getActivities,
  addCalendarItem,
} from "./services/calendarService";
import { getCurrentMonth, filterEventsByCategories } from "./utils/dateUtils";
import "./calendar.css";

export default function CalendarPage() {
  const { year: initYear, month: initMonth } = getCurrentMonth();

  const [weeklyMeetings, setWeeklyMeetings] = useState(() => getWeeklyMeetings());
  const [osutEvents, setOsutEvents] = useState(() => getOsutEvents());
  const [activities, setActivities] = useState(() => getActivities());
  const [activeTab, setActiveTab] = useState("sedinte");
  const [osutYear, setOsutYear] = useState(initYear);
  const [osutMonth, setOsutMonth] = useState(initMonth);
  const [activYear, setActivYear] = useState(initYear);
  const [activMonth, setActivMonth] = useState(initMonth);
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const filteredActivities = filterEventsByCategories(activities, activeFilters);

  function handleOsutMonthChange(y, m) {
    setOsutYear(y);
    setOsutMonth(m);
  }

  function handleActivMonthChange(y, m) {
    setActivYear(y);
    setActivMonth(m);
  }

  function handleCreateEvent(type, payload) {
    addCalendarItem(type, payload);

    if (type === "meetings") {
      setWeeklyMeetings((prev) => [...prev, payload]);
      return;
    }

    if (type === "osut") {
      setOsutEvents((prev) => [...prev, payload]);
      return;
    }

    if (type === "activities") {
      setActivities((prev) => [...prev, payload]);
    }
  }

  return (
    <main className="calendar-page">
      <header className="calendar-page-header">
        <div className="calendar-page-header-inner">
          <div className="calendar-logo-area">
            <span className="calendar-logo-badge" aria-hidden="true">OSUT</span>
            <div>
              <h1 className="calendar-page-title">Calendar OSUT Cluj</h1>
              <p className="calendar-page-desc">
                Ședințe, evenimente și activități ale organizației
              </p>
            </div>
            <button
              className="admin-open-btn"
              onClick={() => setIsAdminModalOpen(true)}
            >
              Adaugă date
            </button>
          </div>
        </div>
      </header>

      <div className="calendar-page-body">
        <CalendarTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="calendar-content">
          {/* ȘEDINȚE SĂPTĂMÂNALE */}
          {activeTab === "sedinte" && (
            <WeeklySchedule
              meetings={weeklyMeetings}
              onEventClick={setSelectedEvent}
            />
          )}

          {/* CALENDAR OSUT */}
          {activeTab === "osut" && (
            <MonthlyCalendar
              events={osutEvents}
              year={osutYear}
              month={osutMonth}
              onMonthChange={handleOsutMonthChange}
              onEventClick={setSelectedEvent}
              panelId="panel-osut"
              tabId="tab-osut"
              heading="Calendar OSUT"
              subtitle="Evenimente și întâlniri oficiale ale organizației."
            />
          )}

          {/* ACTIVITĂȚI */}
          {activeTab === "activitati" && (
            <div className="activitati-layout">
              <CalendarFilters
                activeFilters={activeFilters}
                onFilterChange={setActiveFilters}
              />
              <div className="activitati-calendar-area">
                {activeFilters.length > 0 && (
                  <div className="active-filters-bar" aria-live="polite">
                    <span className="active-filters-label">Filtre active:</span>
                    {activeFilters.map((f) => (
                      <button
                        key={f}
                        className="active-filter-chip"
                        onClick={() =>
                          setActiveFilters(activeFilters.filter((c) => c !== f))
                        }
                        aria-label={`Elimină filtrul ${f}`}
                      >
                        {f} ✕
                      </button>
                    ))}
                    <button
                      className="active-filters-clear"
                      onClick={() => setActiveFilters([])}
                    >
                      Resetează toate
                    </button>
                  </div>
                )}
                <MonthlyCalendar
                  events={filteredActivities}
                  year={activYear}
                  month={activMonth}
                  onMonthChange={handleActivMonthChange}
                  onEventClick={setSelectedEvent}
                  panelId="panel-activitati"
                  tabId="tab-activitati"
                  heading="Activități"
                  subtitle="Traininguri, workshopuri și evenimente ale departamentelor."
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}

      {isAdminModalOpen && (
        <AdminEventModal
          onClose={() => setIsAdminModalOpen(false)}
          onCreate={handleCreateEvent}
        />
      )}
    </main>
  );
}
