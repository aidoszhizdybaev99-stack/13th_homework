import { cars } from "../data/cars";
import "./Footer.css";

export default function Footer() {
  return (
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
  );
}
