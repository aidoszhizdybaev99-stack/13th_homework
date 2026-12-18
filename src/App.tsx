import { useState } from "react";
import CartDrawer from "./components/CartDrawer";
import CatalogPage from "./components/CatalogPage";
import Header from "./components/Header";
import HoursPage from "./components/HoursPage";
import { cars } from "./data/cars";
import { useCart } from "./hooks/useCart";
import { usePath } from "./lib/router";
import "./App.css";

const availableIds = cars.filter((c) => c.status === "available").map((c) => c.id);

export default function App() {
  const path = usePath();
  const [cartOpen, setCartOpen] = useState(false);
  const cart = useCart(availableIds);

  const cartCars = cars.filter((car) => cart.ids.includes(car.id));
  const openCart = () => setCartOpen(true);

  return (
    <>
      <Header cartCount={cartCars.length} onOpenCart={openCart} />

      {path === "/hours" ? (
        <HoursPage />
      ) : (
        <CatalogPage cartIds={cart.ids} onAdd={cart.add} onOpenCart={openCart} />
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
