import "./CartButton.css";

interface CartButtonProps {
  count: number;
  onClick: () => void;
}

export default function CartButton({ count, onClick }: CartButtonProps) {
  return (
    <button
      type="button"
      className="cart-btn"
      aria-label={`Корзина, автомобилей: ${count}`}
      onClick={onClick}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6" />
        <circle cx="9.5" cy="19.5" r="1.4" />
        <circle cx="17" cy="19.5" r="1.4" />
      </svg>
      {count > 0 && <span className="cart-btn__count">{count}</span>}
    </button>
  );
}
