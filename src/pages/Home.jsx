import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then((res) => { if (!res.ok) throw new Error("Unable to load products"); return res.json(); })
      .then(setProducts).catch(() => setProducts([])).finally(() => setLoading(false));
  }, []);
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">THE NOVA EDIT</p>
          <h1>Find your<br /><em>everyday style.</em></h1>
          <p className="hero-copy">Discover thoughtful picks for your wardrobe, your space and everything in between.</p>
          <Link className="primary-button" to="/shop">Explore collection <span>↗</span></Link>
        </div>
        <div className="hero-art"><div className="hero-circle"></div><div className="hero-note">NEW<br />SEASON<br /><b>01 / 26</b></div><div className="hero-caption">STYLE THAT FEELS LIKE YOU.</div></div>
      </section>
      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Popular finds</h2></div><Link className="text-link" to="/shop">View all products ↗</Link></div>
        {loading ? <p className="notice">Loading products…</p> : products.length ? <div className="product-grid">{products.map(p => <ProductCard key={p.id} product={p} />)}</div> : <p className="notice">Products are temporarily unavailable. Please try the shop again.</p>}
      </section>
      <section className="feature-strip"><div><p className="eyebrow">A LITTLE ABOUT NOVA</p><h2>Good finds.<br /><em>Good feeling.</em></h2></div><p>We bring together useful, lovely and easy-to-love products in one simple place. Browse at your own pace and find something that feels right.</p><Link className="outline-button" to="/about">Get to know us</Link></section>
    </>
  );
}