import { numberFormat, priceFormat } from "../lib/format";
import type { Car, CarStatus } from "../types";
import AddToCartButton from "./AddToCartButton";
import "./CarCard.css";

const statusLabel: Record<CarStatus, string> = {
  available: "В наличии",
  reserved: "Резерв",
  sold: "Продан",
};

interface CarCardProps {
  car: Car;
  inCart: boolean;
  /** Фото выше сгиба грузим сразу, остальные — лениво */
  eager?: boolean;
  onAdd: () => void;
  onOpenCart: () => void;
}

export default function CarCard({
  car,
  inCart,
  eager = false,
  onAdd,
  onOpenCart,
}: CarCardProps) {
  return (
    <article className={`card card--${car.status}`}>
      <div className="card__photo">
        <img
          src={car.photo}
          alt={car.photoAlt}
          loading={eager ? "eager" : "lazy"}
          width={900}
          height={600}
        />
        <span className={`badge badge--${car.status}`}>
          {statusLabel[car.status]}
        </span>
      </div>

      <div className="card__info">
        <h3 className="card__title">
          {car.brand} {car.model}
        </h3>
        <p className="card__price">{priceFormat.format(car.price)}</p>
      </div>
      <p className="card__meta">
        {car.year} · {numberFormat.format(car.mileageKm)} км · {car.powerHp} л.с.
      </p>

      {car.status === "available" && (
        <AddToCartButton inCart={inCart} onAdd={onAdd} onOpenCart={onOpenCart} />
      )}
    </article>
  );
}
