export type CarStatus = "available" | "reserved" | "sold";

export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number; // USD
  isNew: boolean; // новое поступление в коллекцию
  mileageKm: number;
  powerHp: number;
  status: CarStatus;
  photo: string;
  photoAlt: string;
  photoAuthor: string;
  photoLicense: string;
  photoUrl: string; // страница файла на Wikimedia Commons
}

export type SortKey =
  | "default"
  | "price-desc"
  | "price-asc"
  | "year-desc"
  | "year-asc";

export interface DaySchedule {
  /** Номер дня как в Date.getDay(): 0 — воскресенье */
  jsDay: number;
  label: string;
  /** null — выходной */
  hours: string | null;
}
