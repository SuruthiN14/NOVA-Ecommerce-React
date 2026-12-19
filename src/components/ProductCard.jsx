import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link className="product-image-wrap" to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <Link className="product-title" to={`/product/${product.id}`}>{product.title}</Link>
        <div className="product-bottom"><strong>₹{(product.price * 92.3).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</strong><button className="small-button" onClick={() => addToCart(product)}>Add</button></div>
      </div>
    </article>
  );
}