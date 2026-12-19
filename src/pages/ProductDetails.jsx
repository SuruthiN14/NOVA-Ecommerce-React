import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const { addToCart } = useCart();
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(r => { if (!r.ok) throw new Error("Product not found"); return r.json(); })
      .then(setProduct).catch(e => setError(e.message));
  }, [id]);
  if (error) return <main className="page-shell"><p className="notice">{error}</p><Link to="/shop">Back to shop</Link></main>;
  if (!product) return <main className="page-shell"><p className="notice">Loading product…</p></main>;
  return <main className="page-shell detail-layout">
    <div className="detail-image"><img src={product.image} alt={product.title} /></div>
    <div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><p className="detail-price">₹{(product.price * 92.3).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</p><p className="detail-description">{product.description}</p><button className="primary-button" onClick={() => addToCart(product)}>Add to cart</button><p><Link className="text-link" to="/shop">← Back to shop</Link></p></div>
  </main>;
}