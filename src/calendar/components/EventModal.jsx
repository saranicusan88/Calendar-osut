import { useEffect } from "react";
import EventBadge from "./EventBadge";
import { formatDateRo } from "../utils/dateUtils";

/**
 * Modal cu detalii pentru un eveniment sau ședință.
 */
export default function EventModal({ event, onClose }) {
  // Închidere cu Escape
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    // Previne scroll pe body
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!event) return null;

  // Ședințele săptămânale au `day` în loc de `date`
  const isWeekly = Boolean(event.day);

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-container">
        {/* Imagine */}
        {event.imageUrl && (
          <div className="modal-image">
            <img src={event.imageUrl} alt={event.title} />
          </div>
        )}

        <div className="modal-body">
          {/* Header */}
          <div className="modal-header">
            <h2 id="modal-title" className="modal-title">
              {event.title}
            </h2>
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Închide detaliile evenimentului"
            >
              ✕
            </button>
          </div>

          {/* Badge-uri categorii */}
          {event.categories?.length > 0 && (
            <div className="modal-badges">
              {event.categories.map((cat) => (
                <EventBadge key={cat} category={cat} />
              ))}
            </div>
          )}

          {/* Meta info */}
          <div className="modal-meta">
            {isWeekly ? (
              <div className="modal-meta-row">
                <span className="modal-meta-icon" aria-hidden="true">📅</span>
                <span>
                  <strong>{event.day}</strong>
                  {event.time && (
                    <> — {event.time}{event.endTime ? ` – ${event.endTime}` : ""}</>
                  )}
                </span>
              </div>
            ) : (
              event.date && (
                <div className="modal-meta-row">
                  <span className="modal-meta-icon" aria-hidden="true">📅</span>
                  <span>
                    {formatDateRo(event.date)}
                    {event.time && (
                      <> — {event.time}{event.endTime ? ` – ${event.endTime}` : ""}</>
                    )}
                  </span>
                </div>
              )
            )}

            {event.location && (
              <div className="modal-meta-row">
                <span className="modal-meta-icon" aria-hidden="true">📍</span>
                <span>{event.location}</span>
              </div>
            )}

            {event.group && (
              <div className="modal-meta-row">
                <span className="modal-meta-icon" aria-hidden="true">🏷</span>
                <span>{event.group}</span>
              </div>
            )}
          </div>

          {/* Descriere */}
          {event.description && (
            <div className="modal-section">
              <h3 className="modal-section-title">Descriere</h3>
              <p className="modal-description">{event.description}</p>
            </div>
          )}

          {/* Linkuri */}
          {event.links?.length > 0 && (
            <div className="modal-section">
              <h3 className="modal-section-title">Linkuri utile</h3>
              <ul className="modal-links">
                {event.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-link"
                    >
                      {link.label}
                      <span className="modal-link-icon" aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Instagram */}
          {event.instagramUrl && (
            <div className="modal-section">
              <a
                href={event.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-instagram"
                aria-label={`Vezi pe Instagram – ${event.title}`}
              >
                <span aria-hidden="true">📸</span> Vezi pe Instagram
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
