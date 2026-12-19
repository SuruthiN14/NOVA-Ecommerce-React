import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/">NOVA<span>.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </nav>
        <Link className="cart-link" to="/cart" aria-label={`Cart with ${count} items`}>
          Cart <span className="cart-count">{count}</span>
        </Link>
      </div>
    </header>
  );
}