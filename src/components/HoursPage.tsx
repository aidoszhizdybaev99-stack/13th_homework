import { useEffect } from "react";
import { schedule } from "../data/hours";
import { Link } from "../lib/router";
import "./HoursPage.css";

export default function HoursPage() {
  const today = new Date().getDay();

  useEffect(() => {
    const previous = document.title;
    document.title = "Часы работы — Rare.Garage";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <main className="hours">
      <p className="hours__eyebrow">Шоурум</p>
      <h2 className="hours__title">
        Часы <em>работы</em>
      </h2>
      <p className="hours__text">
        Приезжайте посмотреть машины вживую. Просмотр и тест-драйв — по
        предварительной записи: так мы подготовим автомобиль к вашему приходу.
      </p>

      <table className="hours__table" aria-label="Расписание по дням недели">
        <tbody>
          {schedule.map((day) => {
            const isToday = day.jsDay === today;
            return (
              <tr
                key={day.jsDay}
                className={`hours__row${isToday ? " hours__row--today" : ""}`}
                aria-current={isToday ? "date" : undefined}
              >
                <th scope="row">
                  {day.label}
                  {isToday && <span className="hours__tag">Сегодня</span>}
                </th>
                <td className={day.hours ? undefined : "hours__off"}>
                  {day.hours ?? "Выходной"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <Link to="/" className="hours__back">
        ← Вернуться в каталог
      </Link>
    </main>
  );
}
