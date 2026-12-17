import "./SortSelect.css";

export type SortKey = "default" | "price-desc" | "price-asc" | "year-desc" | "year-asc";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "default", label: "По умолчанию" },
  { value: "price-desc", label: "Сначала дорогие" },
  { value: "price-asc", label: "Сначала дешёвые" },
  { value: "year-desc", label: "Сначала новые" },
  { value: "year-asc", label: "Сначала старые" },
];

interface SortSelectProps {
  value: SortKey;
  onChange: (value: SortKey) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <select
      className="sort-select"
      aria-label="Сортировка"
      value={value}
      onChange={(e) => onChange(e.target.value as SortKey)}
    >
      {sortOptions.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
