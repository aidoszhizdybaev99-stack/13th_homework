import { useState } from "react";
import AddToCartButton from "./components/AddToCartButton";
import CartButton from "./components/CartButton";
import CartDrawer from "./components/CartDrawer";
import CategoryButton from "./components/CategoryButton";
import Hero from "./components/Hero";
import SortSelect, { type SortKey } from "./components/SortSelect";
import { cars, type Car, type CarStatus } from "./data/cars";
import { useCart } from "./hooks/useCart";
import { numberFormat, priceFormat } from "./lib/format";
import "./App.css";

const brands = [...new Set(cars.map((car) => car.brand))];
const availableIds = cars.filter((c) => c.status === "available").map((c) => c.id);

const sorters: Record<SortKey, ((a: Car, b: Car) => number) | null> = {
  default: null,
  "price-desc": (a, b) => b.price - a.price,
  "price-asc": (a, b) => a.price - b.price,
  "year-desc": (a, b) => b.year - a.year,
  "year-asc": (a, b) => a.year - b.year,
};

const statusLabel: Record<CarStatus, string> = {
  available: "В наличии",
  reserved: "Резерв",
  sold: "Продан",
};

export default function App() {
  const [brand, setBrand] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("default");
  const [cartOpen, setCartOpen] = useState(false);
  const cart = useCart(availableIds);

  const filtered = brand ? cars.filter((car) => car.brand === brand) : cars;
  const compare = sorters[sort];
  const visibleCars = compare ? [...filtered].sort(compare) : filtered;
  const cartCars = cars.filter((car) => cart.ids.includes(car.id));

  return (
    <>
      <header className="header">
        <div className="header__inner">
          <h1 className="logo">
            Rare<span>.</span>Garage
          </h1>
          <CartButton count={cartCars.length} onClick={() => setCartOpen(true)} />
        </div>
      </header>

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
          {visibleCars.map((car) => (
            <li key={car.id}>
              <article className={`card card--${car.status}`}>
                <div className="card__photo">
                  <img
                    src={car.photo}
                    alt={car.photoAlt}
                    loading={car.id === 1 ? "eager" : "lazy"}
                    width={900}
                    height={600}
                  />
                  <span className={`badge badge--${car.status}`}>
                    {statusLabel[car.status]}
                  </span>
                </div>

                <div className="card__info">
                  <h2 className="card__title">
                    {car.brand} {car.model}
                  </h2>
                  <p className="card__price">{priceFormat.format(car.price)}</p>
                </div>
                <p className="card__meta">
                  {car.year} · {numberFormat.format(car.mileageKm)} км ·{" "}
                  {car.powerHp} л.с.
                </p>

                {car.status === "available" && (
                  <AddToCartButton
                    inCart={cart.ids.includes(car.id)}
                    onAdd={() => cart.add(car.id)}
                    onOpenCart={() => setCartOpen(true)}
                  />
                )}
              </article>
            </li>
          ))}
        </ul>
      </main>

      <footer className="footer">
        Демо-данные. Фото — Wikimedia Commons:
        <p className="credits">
          {cars.map((car, i) => (
            <span key={car.id}>
              {i > 0 && ", "}
              <a href={car.photoUrl} target="_blank" rel="noreferrer">
                {car.photoAuthor}
              </a>{" "}
              ({car.photoLicense})
            </span>
          ))}
        </p>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cartCars}
        onClose={() => setCartOpen(false)}
        onRemove={cart.remove}
        onCheckout={cart.clear}
      />
    </>
  );
}
