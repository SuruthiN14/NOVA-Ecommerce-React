import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(r => { if (!r.ok) throw new Error("Could not load products"); return r.json(); })
      .then(setProducts).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(products.map(p => p.category))];
  const visible = useMemo(() => {
    let list = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) && (category === "all" || p.category === category));
    if (sort === "low") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [products, search, category, sort]);

  return <main className="page-shell">
    <div className="page-intro"><p className="eyebrow">THE COLLECTION</p><h1>Shop <em>all finds.</em></h1><p>Explore pieces picked for everyday living.</p></div>
    <div className="shop-controls">
      <input aria-label="Search products" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" />
      <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}><option value="all">All categories</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select>
      <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
    </div>
    {loading && <p className="notice">Loading products…</p>}
    {error && <p className="notice error">{error}. Please refresh the page.</p>}
    {!loading && !error && <><p className="result-count">{visible.length} products found</p><div className="product-grid">{visible.map(p => <ProductCard key={p.id} product={p} />)}</div>{!visible.length && <p className="notice">No products match your search.</p>}</>}
  </main>;
}