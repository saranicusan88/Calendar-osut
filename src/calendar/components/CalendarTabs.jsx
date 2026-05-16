import { TABS } from "../calendarConfig";

/**
 * Taburi principale ale paginii de calendar.
 */
export default function CalendarTabs({ activeTab, onTabChange }) {
  return (
    <nav className="calendar-tabs" role="tablist" aria-label="Secțiuni calendar">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`panel-${tab.id}`}
          id={`tab-${tab.id}`}
          className={`calendar-tab${activeTab === tab.id ? " calendar-tab--active" : ""}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
