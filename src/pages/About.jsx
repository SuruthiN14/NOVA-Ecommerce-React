import { Link } from "react-router-dom";

export default function About() {
  return <main className="page-shell">
    <section className="page-intro about-intro"><p className="eyebrow">OUR STORY</p><h1>Everyday finds,<br /><em>with a little meaning.</em></h1><p>NOVA is a fashion and lifestyle storefront made for discovering useful, lovely and easy-to-enjoy products.</p></section>
    <section className="about-grid"><div className="about-number">01</div><div><p className="eyebrow">WHAT WE BELIEVE</p><h2>Simple choices.<br /><em>Fresh perspective.</em></h2><p>We believe shopping should feel clear and enjoyable. NOVA brings products together in a clean, easy-to-browse space so you can spend less time searching and more time finding what you love.</p><Link className="outline-button" to="/shop">Explore the collection</Link></div></section>
    <section className="values-row"><div><b>01 / Curated</b><p>A considered selection of everyday products.</p></div><div><b>02 / Simple</b><p>An easy experience across devices.</p></div><div><b>03 / You</b><p>Find pieces that suit your own style.</p></div></section>
  </main>;
}