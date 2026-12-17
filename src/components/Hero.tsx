import { cars } from "../data/cars";
import "./Hero.css";

const years = cars.map((car) => car.year);
const yearRange = `${Math.min(...years)}–${Math.max(...years)}`;

export default function Hero() {
  return (
    <section className="hero">
      <p className="hero__eyebrow">Коллекционные автомобили</p>
      <h2 className="hero__title">
        Машины, у которых есть <em>история</em>
      </h2>
      <p className="hero__text">
        Небольшая коллекция проверенных раритетов 1950–1970-х годов. Оригинальные
        агрегаты, документы и честное состояние.
      </p>
      <ul className="hero__facts">
        <li>
          <strong>{cars.length}</strong> автомобилей
        </li>
        <li>
          <strong>{yearRange}</strong> годы выпуска
        </li>
        <li>
          <strong>100%</strong> проверка подлинности
        </li>
      </ul>
    </section>
  );
}
