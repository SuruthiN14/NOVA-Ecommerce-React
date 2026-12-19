import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const inr = value => `₹${(value * 92.3).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

export default function Cart() {
  const { cart, changeQuantity, removeFromCart, total, clearCart } = useCart();
  return <main className="page-shell">
    <div className="page-intro"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping <em>bag.</em></h1></div>
    {!cart.length ? <div className="empty-state"><h2>Your cart is waiting.</h2><p>Find something lovely to add.</p><Link className="primary-button" to="/shop">Explore products</Link></div> :
      <div className="cart-layout"><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}><img src={item.image} alt={item.title}/><div className="cart-item-info"><h3>{item.title}</h3><p>{inr(item.price)}</p><div className="quantity"><button onClick={() => changeQuantity(item.id,-1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id,1)} aria-label="Increase quantity">+</button></div></div><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></article>)}</div>
      <aside className="cart-summary"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>{inr(total)}</strong></div><div className="summary-line"><span>Shipping</span><strong>Free</strong></div><div className="summary-line total-line"><span>Total</span><strong>{inr(total)}</strong></div><button className="primary-button full-button" onClick={() => window.alert("Thank you! Checkout is a demo for this project.")}>Checkout</button><button className="clear-button" onClick={clearCart}>Clear cart</button></aside></div>}
  </main>;
}