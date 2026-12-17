import "./AddToCartButton.css";

interface AddToCartButtonProps {
  inCart: boolean;
  onAdd: () => void;
  onOpenCart: () => void;
}

export default function AddToCartButton({
  inCart,
  onAdd,
  onOpenCart,
}: AddToCartButtonProps) {
  return (
    <button
      type="button"
      className={`add-btn${inCart ? " add-btn--in" : ""}`}
      onClick={inCart ? onOpenCart : onAdd}
    >
      {inCart ? "В корзине" : "В корзину"}
    </button>
  );
}
