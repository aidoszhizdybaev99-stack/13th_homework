import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "rare-garage-cart";

function load(validIds: number[]): number[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is number => validIds.includes(id));
  } catch {
    return [];
  }
}

/**
 * Корзина хранит id автомобилей. Каждый раритет в единственном экземпляре,
 * поэтому количества нет — машина либо в корзине, либо нет.
 */
export function useCart(validIds: number[]) {
  const [ids, setIds] = useState<number[]>(() => load(validIds));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // хранилище недоступно (приватный режим) — корзина живёт до перезагрузки
    }
  }, [ids]);

  const add = useCallback(
    (id: number) => setIds((prev) => (prev.includes(id) ? prev : [...prev, id])),
    [],
  );
  const remove = useCallback(
    (id: number) => setIds((prev) => prev.filter((x) => x !== id)),
    [],
  );
  const clear = useCallback(() => setIds([]), []);

  return { ids, add, remove, clear };
}
