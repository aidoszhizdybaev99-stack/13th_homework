import { useState } from "react";
import { cars } from "../data/cars";
import type { Car, SortKey } from "../types";
import CarGrid from "./CarGrid";
import CategoryButton from "./CategoryButton";
import Footer from "./Footer";
import Hero from "./Hero";
import Section from "./Section";
import SortSelect from "./SortSelect";
import "./CatalogPage.css";

const brands = [...new Set(cars.map((car) => car.brand))];

/** Порог раздела «Дороже …», USD */
const EXPENSIVE_FROM = 500_000;

const sorters: Record<SortKey, ((a: Car, b: Car) => number) | null> = {
  default: null,
  "price-desc": (a, b) => b.price - a.price,
  "price-asc": (a, b) => a.price - b.price,
  "year-desc": (a, b) => b.year - a.year,
  "year-asc": (a, b) => a.year - b.year,
};

interface CatalogPageProps {
  /** Каталог с актуальными статусами склада */
  cars: Car[];
  cartIds: number[];
  onAdd: (id: number) => void;
  onOpenCart: () => void;
}

export default function CatalogPage({
  cars: stock,
  cartIds,
  onAdd,
  onOpenCart,
}: CatalogPageProps) {
  const [brand, setBrand] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("default");

  const newCars = stock.filter((car) => car.isNew);
  const expensiveCars = stock
    .filter((car) => car.price > EXPENSIVE_FROM)
    .sort((a, b) => b.price - a.price);
  const filtered = brand ? stock.filter((car) => car.brand === brand) : stock;
  const compare = sorters[sort];
  const visibleCars = compare ? [...filtered].sort(compare) : filtered;

  const grid = { cartIds, onAdd, onOpenCart };

  return (
    <>
      <Hero />

      <main className="catalog">
        <Section title="Новинки">
          <CarGrid cars={newCars} eagerFirst {...grid} />
        </Section>

        <Section title="Все машины">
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

          <CarGrid cars={visibleCars} {...grid} />
        </Section>

        <Section title={`Дороже ${EXPENSIVE_FROM / 1000} тыс. $`}>
          <CarGrid cars={expensiveCars} {...grid} />
        </Section>
      </main>

      <Footer />
    </>
  );
}
