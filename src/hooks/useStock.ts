import { useEffect, useState } from "react";
import { cars } from "../data/cars";
import type { Car, CarStatus } from "../types";

const WAREHOUSE_URL =
  import.meta.env.VITE_WAREHOUSE_URL ??
  "https://14th-homework.aidoszhizdybaev99.workers.dev";

const REFRESH_MS = 30_000;

const isStatus = (value: unknown): value is CarStatus =>
  value === "available" || value === "reserved" || value === "sold";

/**
 * Каталог со статусами со склада. Пока склад не ответил или недоступен,
 * остаются последние известные статусы (вначале — из data/cars.ts).
 */
export function useStock(): Car[] {
  const [stock, setStock] = useState<Car[]>(cars);

  useEffect(() => {
    async function refresh() {
      try {
        const res = await fetch(`${WAREHOUSE_URL}/api/inventory`);
        if (!res.ok) return;
        const items: { id: number; status: unknown }[] = await res.json();
        const statuses = new Map(items.map((item) => [item.id, item.status]));
        setStock(
          cars.map((car) => {
            const status = statuses.get(car.id);
            return isStatus(status) ? { ...car, status } : car;
          }),
        );
      } catch {
        // нет связи со складом — попробуем при следующем обновлении
      }
    }

    const refreshIfVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };

    void refresh();
    const timer = setInterval(refreshIfVisible, REFRESH_MS);
    document.addEventListener("visibilitychange", refreshIfVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshIfVisible);
    };
  }, []);

  return stock;
}
