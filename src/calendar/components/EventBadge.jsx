import { getCategoryGroup, categoryGroupColors } from "../calendarConfig";

/**
 * Badge vizual pentru o categorie.
 */
export default function EventBadge({ category }) {
  const group = getCategoryGroup(category);
  const colors = categoryGroupColors[group] || categoryGroupColors["tip"];

  return (
    <span
      className="event-badge"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        border: `1px solid ${colors.border}`,
      }}
    >
      {category}
    </span>
  );
}
