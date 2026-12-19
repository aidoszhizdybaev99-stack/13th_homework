import { useState } from "react";
import CartDrawer from "./components/CartDrawer";
import CatalogPage from "./components/CatalogPage";
import Header from "./components/Header";
import HoursPage from "./components/HoursPage";
import { cars } from "./data/cars";
import { useCart } from "./hooks/useCart";
import { useStock } from "./hooks/useStock";
import { usePath } from "./lib/router";
import "./App.css";

const allIds = cars.map((c) => c.id);

export default function App() {
  const path = usePath();
  const [cartOpen, setCartOpen] = useState(false);
  const cart = useCart(allIds);
  const stock = useStock();

  // Зарезервированные и проданные на складе машины из корзины пропадают
  const cartCars = stock.filter(
    (car) => car.status === "available" && cart.ids.includes(car.id),
  );
  const openCart = () => setCartOpen(true);

  return (
    <>
      <Header cartCount={cartCars.length} onOpenCart={openCart} />

      {path === "/hours" ? (
        <HoursPage />
      ) : (
        <CatalogPage cars={stock} cartIds={cart.ids} onAdd={cart.add} onOpenCart={openCart} />
      )}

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
