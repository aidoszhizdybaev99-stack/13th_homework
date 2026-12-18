import { Link, usePath } from "../lib/router";
import CartButton from "./CartButton";
import "./Header.css";

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ cartCount, onOpenCart }: HeaderProps) {
  const path = usePath();

  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="logo">
          <Link to="/">
            Rare<span>.</span>Garage
          </Link>
        </h1>
        <nav className="header__actions" aria-label="Основная навигация">
          <Link
            to="/hours"
            className="nav-link"
            aria-current={path === "/hours" ? "page" : undefined}
          >
            Часы работы
          </Link>
          <CartButton count={cartCount} onClick={onOpenCart} />
        </nav>
      </div>
    </header>
  );
}
