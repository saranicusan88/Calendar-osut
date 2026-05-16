import { useMemo, useState } from "react";
import { ADMIN_PANEL_PASSWORD, DAYS_RO } from "../calendarConfig";

const TYPE_OPTIONS = [
  { value: "meetings", label: "Ședințe săptămânale" },
  { value: "osut", label: "Evenimente Calendar OSUT" },
  { value: "activities", label: "Activități" },
];

function initialFormState() {
  return {
    type: "meetings",
    title: "",
    day: DAYS_RO[0],
    date: "",
    time: "",
    endTime: "",
    department: "",
    group: "",
    location: "",
    categoriesText: "",
    description: "",
    imageUrl: "",
    instagramUrl: "",
    linkLabel: "",
    linkUrl: "",
  };
}

export default function AdminEventModal({ onClose, onCreate }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [errorText, setErrorText] = useState("");
  const [form, setForm] = useState(initialFormState);
  const [isSaving, setIsSaving] = useState(false);

  const selectedTypeLabel = useMemo(
    () => TYPE_OPTIONS.find((option) => option.value === form.type)?.label || "",
    [form.type],
  );

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) onClose();
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();

    if (password === ADMIN_PANEL_PASSWORD) {
      setIsAuthenticated(true);
      setErrorText("");
      return;
    }

    setErrorText("Parolă incorectă.");
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function buildPayload() {
    const categories = form.categoriesText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const links =
      form.linkLabel.trim() && form.linkUrl.trim()
        ? [{ label: form.linkLabel.trim(), url: form.linkUrl.trim() }]
        : [];

    const base = {
      id: `${form.type}-${Date.now()}`,
      title: form.title.trim(),
      time: form.time.trim(),
      endTime: form.endTime.trim(),
      department: form.department.trim(),
      group: form.group.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      categories,
      imageUrl: form.imageUrl.trim(),
      instagramUrl: form.instagramUrl.trim(),
      links,
    };

    if (form.type === "meetings") {
      return {
        ...base,
        day: form.day,
      };
    }

    return {
      ...base,
      date: form.date,
    };
  }

  async function handleCreateSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    setErrorText("");

    try {
      const payload = buildPayload();
      onCreate(form.type, payload);
      onClose();
    } catch {
      setErrorText("Nu s-a putut salva evenimentul. Verifică datele introduse.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="admin-modal-backdrop" onClick={closeOnBackdrop} role="dialog" aria-modal="true">
      <div className="admin-modal-container">
        <div className="admin-modal-header">
          <h2 className="admin-modal-title">
            {isAuthenticated ? "Adaugă element în calendar" : "Autentificare admin"}
          </h2>
          <button className="admin-modal-close" onClick={onClose} aria-label="Închide">
            ✕
          </button>
        </div>

        {!isAuthenticated ? (
          <form className="admin-modal-form" onSubmit={handlePasswordSubmit}>
            <label className="admin-label" htmlFor="admin-password">
              Introdu parola
            </label>
            <input
              id="admin-password"
              type="password"
              className="admin-input"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {errorText && <p className="admin-error">{errorText}</p>}
            <button className="admin-submit" type="submit">
              Continuă
            </button>
          </form>
        ) : (
          <form className="admin-modal-form" onSubmit={handleCreateSubmit}>
            <label className="admin-label" htmlFor="admin-type">
              Tip date
            </label>
            <select
              id="admin-type"
              className="admin-input"
              value={form.type}
              onChange={(event) => updateField("type", event.target.value)}
            >
              {TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <p className="admin-helper">Completezi: {selectedTypeLabel}</p>

            <label className="admin-label" htmlFor="admin-title">
              Titlu
            </label>
            <input
              id="admin-title"
              className="admin-input"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              required
            />

            {form.type === "meetings" ? (
              <>
                <label className="admin-label" htmlFor="admin-day">
                  Zi
                </label>
                <select
                  id="admin-day"
                  className="admin-input"
                  value={form.day}
                  onChange={(event) => updateField("day", event.target.value)}
                >
                  {DAYS_RO.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </>
            ) : (
              <>
                <label className="admin-label" htmlFor="admin-date">
                  Dată
                </label>
                <input
                  id="admin-date"
                  type="date"
                  className="admin-input"
                  value={form.date}
                  onChange={(event) => updateField("date", event.target.value)}
                  required
                />
              </>
            )}

            <div className="admin-grid-two">
              <div>
                <label className="admin-label" htmlFor="admin-time">
                  Ora start
                </label>
                <input
                  id="admin-time"
                  type="time"
                  className="admin-input"
                  value={form.time}
                  onChange={(event) => updateField("time", event.target.value)}
                  required
                />
              </div>
              <div>
                <label className="admin-label" htmlFor="admin-end-time">
                  Ora final
                </label>
                <input
                  id="admin-end-time"
                  type="time"
                  className="admin-input"
                  value={form.endTime}
                  onChange={(event) => updateField("endTime", event.target.value)}
                />
              </div>
            </div>

            <label className="admin-label" htmlFor="admin-department">
              Departament
            </label>
            <input
              id="admin-department"
              className="admin-input"
              value={form.department}
              onChange={(event) => updateField("department", event.target.value)}
            />

            <label className="admin-label" htmlFor="admin-group">
              Grup
            </label>
            <input
              id="admin-group"
              className="admin-input"
              value={form.group}
              onChange={(event) => updateField("group", event.target.value)}
              placeholder="ex: Servicii, Direcții, Proiecte"
            />

            <label className="admin-label" htmlFor="admin-location">
              Locație
            </label>
            <input
              id="admin-location"
              className="admin-input"
              value={form.location}
              onChange={(event) => updateField("location", event.target.value)}
            />

            <label className="admin-label" htmlFor="admin-categories">
              Categorii (separate prin virgulă)
            </label>
            <input
              id="admin-categories"
              className="admin-input"
              value={form.categoriesText}
              onChange={(event) => updateField("categoriesText", event.target.value)}
              placeholder="ex: IT, Intern"
            />

            <label className="admin-label" htmlFor="admin-description">
              Descriere
            </label>
            <textarea
              id="admin-description"
              className="admin-input admin-textarea"
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              rows={3}
            />

            <div className="admin-grid-two">
              <div>
                <label className="admin-label" htmlFor="admin-link-label">
                  Label link (opțional)
                </label>
                <input
                  id="admin-link-label"
                  className="admin-input"
                  value={form.linkLabel}
                  onChange={(event) => updateField("linkLabel", event.target.value)}
                />
              </div>
              <div>
                <label className="admin-label" htmlFor="admin-link-url">
                  URL link (opțional)
                </label>
                <input
                  id="admin-link-url"
                  type="url"
                  className="admin-input"
                  value={form.linkUrl}
                  onChange={(event) => updateField("linkUrl", event.target.value)}
                />
              </div>
            </div>

            <div className="admin-grid-two">
              <div>
                <label className="admin-label" htmlFor="admin-image">
                  Image URL (opțional)
                </label>
                <input
                  id="admin-image"
                  type="url"
                  className="admin-input"
                  value={form.imageUrl}
                  onChange={(event) => updateField("imageUrl", event.target.value)}
                />
              </div>
              <div>
                <label className="admin-label" htmlFor="admin-instagram">
                  Instagram URL (opțional)
                </label>
                <input
                  id="admin-instagram"
                  type="url"
                  className="admin-input"
                  value={form.instagramUrl}
                  onChange={(event) => updateField("instagramUrl", event.target.value)}
                />
              </div>
            </div>

            {errorText && <p className="admin-error">{errorText}</p>}

            <button className="admin-submit" type="submit" disabled={isSaving}>
              {isSaving ? "Se salvează..." : "Adaugă în calendar"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
