import { cars, type CarStatus } from "./data/cars";
import "./App.css";

const statusLabel: Record<CarStatus, string> = {
  available: "В наличии",
  reserved: "Резерв",
  sold: "Продан",
};

const priceFormat = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const numberFormat = new Intl.NumberFormat("ru-RU");

export default function App() {
  return (
    <>
      <header className="header">
        <h1 className="logo">
          Rare<span>.</span>Garage
        </h1>
      </header>

      <main className="catalog">
        <ul className="grid">
          {cars.map((car) => (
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
    </>
  );
}
