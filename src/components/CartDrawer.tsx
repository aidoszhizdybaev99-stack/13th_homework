import { useEffect, useRef, useState } from "react";
import type { Car } from "../data/cars";
import { priceFormat } from "../lib/format";
import "./CartDrawer.css";

interface CartDrawerProps {
  open: boolean;
  items: Car[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) setDone(false);
  }, [open]);

  const total = items.reduce((sum, car) => sum + car.price, 0);

  return (
    <dialog
      ref={ref}
      className="cart"
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cart__inner">
        <div className="cart__head">
          <h2 id="cart-title" className="cart__title">
            Корзина
          </h2>
          <button
            type="button"
            className="cart__close"
            aria-label="Закрыть корзину"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {done ? (
          <p className="cart__empty">
            Спасибо! Заявка принята, мы свяжемся с вами.
            <br />
            <span className="cart__note">Это демо, ничего не отправлено.</span>
          </p>
        ) : items.length === 0 ? (
          <p className="cart__empty">Корзина пуста</p>
        ) : (
          <>
            <ul className="cart__list">
              {items.map((car) => (
                <li key={car.id} className="cart__item">
                  <img src={car.photo} alt="" width={96} height={64} />
                  <div className="cart__item-info">
                    <p className="cart__item-title">
                      {car.brand} {car.model}
                    </p>
                    <p className="cart__item-price">
                      {priceFormat.format(car.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cart__remove"
                    aria-label={`Убрать ${car.brand} ${car.model}`}
                    onClick={() => onRemove(car.id)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart__foot">
              <p className="cart__total">
                <span>Итого</span>
                <strong>{priceFormat.format(total)}</strong>
              </p>
              <button
                type="button"
                className="cart__checkout"
                onClick={() => {
                  onCheckout();
                  setDone(true);
                }}
              >
                Оформить заявку
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
