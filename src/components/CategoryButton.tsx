import "./CategoryButton.css";

interface CategoryButtonProps {
  label: string;
  active?: boolean;
  onClick: () => void;
}

export default function CategoryButton({
  label,
  active = false,
  onClick,
}: CategoryButtonProps) {
  return (
    <button
      type="button"
      className={`category-btn${active ? " category-btn--active" : ""}`}
      aria-pressed={active}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
