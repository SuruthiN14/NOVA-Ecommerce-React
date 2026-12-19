import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div><Link className="brand footer-brand" to="/">NOVA<span>.</span></Link><p>Everyday finds, thoughtfully picked.</p></div>
        <div className="footer-links"><Link to="/about">About</Link><Link to="/contact">Contact Us</Link><Link to="/shop">Shop</Link></div>
        <small>© {new Date().getFullYear()} NOVA. Demo storefront.</small>
      </div>
    </footer>
  );
}