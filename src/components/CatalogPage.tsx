import { useState } from "react";
import { cars } from "../data/cars";
import type { Car, SortKey } from "../types";
import CarCard from "./CarCard";
import CategoryButton from "./CategoryButton";
import Footer from "./Footer";
import Hero from "./Hero";
import SortSelect from "./SortSelect";
import "./CatalogPage.css";

const brands = [...new Set(cars.map((car) => car.brand))];

const sorters: Record<SortKey, ((a: Car, b: Car) => number) | null> = {
  default: null,
  "price-desc": (a, b) => b.price - a.price,
  "price-asc": (a, b) => a.price - b.price,
  "year-desc": (a, b) => b.year - a.year,
  "year-asc": (a, b) => a.year - b.year,
};

interface CatalogPageProps {
  cartIds: number[];
  onAdd: (id: number) => void;
  onOpenCart: () => void;
}

export default function CatalogPage({
  cartIds,
  onAdd,
  onOpenCart,
}: CatalogPageProps) {
  const [brand, setBrand] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("default");

  const filtered = brand ? cars.filter((car) => car.brand === brand) : cars;
  const compare = sorters[sort];
  const visibleCars = compare ? [...filtered].sort(compare) : filtered;

  return (
    <>
      <Hero />

      <main className="catalog">
        <div className="filters" role="group" aria-label="Марка">
          <CategoryButton
            label="Все"
            active={brand === null}
            onClick={() => setBrand(null)}
          />
          {brands.map((b) => (
            <CategoryButton
              key={b}
              label={b}
              active={brand === b}
              onClick={() => setBrand(b)}
            />
          ))}
        </div>

        <div className="sort">
          <SortSelect value={sort} onChange={setSort} />
        </div>

        <ul className="grid">
          {visibleCars.map((car, i) => (
            <li key={car.id}>
              <CarCard
                car={car}
                inCart={cartIds.includes(car.id)}
                eager={i === 0}
                onAdd={() => onAdd(car.id)}
                onOpenCart={onOpenCart}
              />
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </>
  );
}
