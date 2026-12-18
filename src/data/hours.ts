export interface DaySchedule {
  /** Номер дня как в Date.getDay(): 0 — воскресенье */
  jsDay: number;
  label: string;
  /** null — выходной */
  hours: string | null;
}

// Демо-данные: замените на реальный график работы.
export const schedule: DaySchedule[] = [
  { jsDay: 1, label: "Понедельник", hours: "10:00–20:00" },
  { jsDay: 2, label: "Вторник", hours: "10:00–20:00" },
  { jsDay: 3, label: "Среда", hours: "10:00–20:00" },
  { jsDay: 4, label: "Четверг", hours: "10:00–20:00" },
  { jsDay: 5, label: "Пятница", hours: "10:00–20:00" },
  { jsDay: 6, label: "Суббота", hours: "11:00–18:00" },
  { jsDay: 0, label: "Воскресенье", hours: null },
];
