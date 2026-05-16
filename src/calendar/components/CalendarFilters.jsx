import { calendarGroups } from "../calendarConfig";

/**
 * Filtre pe categorii pentru tabul Activități.
 * Organizate vizual pe grupuri, cu checkbox-uri.
 */
export default function CalendarFilters({ activeFilters, onFilterChange }) {
  function toggleFilter(category) {
    if (activeFilters.includes(category)) {
      onFilterChange(activeFilters.filter((c) => c !== category));
    } else {
      onFilterChange([...activeFilters, category]);
    }
  }

  function clearAll() {
    onFilterChange([]);
  }

  const hasActive = activeFilters.length > 0;

  return (
    <aside className="calendar-filters" aria-label="Filtre activități">
      <div className="filters-header">
        <span className="filters-title">Filtrează</span>
        {hasActive && (
          <button
            className="filters-clear"
            onClick={clearAll}
            aria-label="Șterge toate filtrele"
          >
            Resetează
          </button>
        )}
      </div>

      {calendarGroups.map((group) => (
        <div key={group.id} className="filter-group">
          <span className="filter-group-title">{group.title}</span>
          <ul className="filter-list">
            {group.categories.map((cat) => {
              const checked = activeFilters.includes(cat);
              const id = `filter-${cat.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <li key={cat} className="filter-item">
                  <label htmlFor={id} className={`filter-label${checked ? " filter-label--active" : ""}`}>
                    <input
                      id={id}
                      type="checkbox"
                      className="filter-checkbox"
                      checked={checked}
                      onChange={() => toggleFilter(cat)}
                    />
                    <span className="filter-checkmark" aria-hidden="true">
                      {checked ? "✓" : ""}
                    </span>
                    {cat}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </aside>
  );
}
