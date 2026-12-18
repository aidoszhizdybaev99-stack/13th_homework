import type { Car } from "../types";
import CarCard from "./CarCard";
import "./CarGrid.css";

interface CarGridProps {
  cars: Car[];
  cartIds: number[];
  /** Первое фото грузим сразу — только для самого верхнего списка на странице */
  eagerFirst?: boolean;
  onAdd: (id: number) => void;
  onOpenCart: () => void;
}

export default function CarGrid({
  cars,
  cartIds,
  eagerFirst = false,
  onAdd,
  onOpenCart,
}: CarGridProps) {
  if (cars.length === 0) {
    return <p className="grid__empty">Пока ничего нет</p>;
  }

  return (
    <ul className="grid">
      {cars.map((car, i) => (
        <li key={car.id}>
          <CarCard
            car={car}
            inCart={cartIds.includes(car.id)}
            eager={eagerFirst && i === 0}
            onAdd={() => onAdd(car.id)}
            onOpenCart={onOpenCart}
          />
        </li>
      ))}
    </ul>
  );
}
