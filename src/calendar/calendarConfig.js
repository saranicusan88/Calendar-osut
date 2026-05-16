export const calendarGroups = [
  {
    id: "directii",
    title: "Direcții",
    categories: [
      "Cultural",
      "Divertisment",
      "Educațional",
      "Sport și sănătate",
      "Tineret"
    ]
  },
  {
    id: "servicii",
    title: "Servicii",
    categories: [
      "Financiar",
      "Imagine",
      "IT",
      "Media",
      "Tehnic-Administrativ"
    ]
  },
  {
    id: "proiecte",
    title: "Proiecte",
    categories: [
      "Gala Aniversară",
      "InfoTech",
      "PoliHack",
      "Viitor Inginer"
    ]
  },
  {
    id: "tip",
    title: "Tip",
    categories: [
      "Intern",
      "Extern"
    ]
  }
];

export const osutCategories = ["OSUT"];

export const allCategories = calendarGroups.flatMap(g => g.categories);

// Culori pe grup pentru badge-uri
export const categoryGroupColors = {
  directii: { bg: "#3f1113", text: "#fecaca", border: "#f87171" },
  servicii: { bg: "#1f2937", text: "#e5e7eb", border: "#6b7280" },
  proiecte: { bg: "#2e0f12", text: "#fda4af", border: "#fb7185" },
  tip: { bg: "#171a21", text: "#d1d5db", border: "#4b5563" },
  osut: { bg: "#7f1d1d", text: "#fee2e2", border: "#f87171" }
};

export function getCategoryGroup(category) {
  if (osutCategories.includes(category)) return "osut";
  for (const group of calendarGroups) {
    if (group.categories.includes(category)) return group.id;
  }
  return "tip";
}

export const TABS = [
  { id: "sedinte", label: "Ședințe săptămânale" },
  { id: "osut", label: "Calendar OSUT" },
  { id: "activitati", label: "Activități" }
];

export const DAYS_RO = ["Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă", "Duminică"];

export const MONTHS_RO = [
  "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
  "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"
];

export const ADMIN_PANEL_PASSWORD = "osut-admin-2026";
