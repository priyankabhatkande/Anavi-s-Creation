import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart, Star } from "lucide-react";
import { Container } from "@/components/layout/container";

const image = {
  hero: "/images/home-hero-editorial.jpg",
  product: [
    "/images/admin-login-editorial.jpg",
    "/images/customer-login-editorial.jpg",
    "/images/dresses-category.jpg",
    "/images/admin-login-editorial.jpg",
  ],
  atelier: "/images/customer-login-editorial.jpg",
};

const categories = [
  { name: "Sarees", craft: "Banarasi & Kanjeevaram", photo: image.product[0] },
  { name: "Kurtis", craft: "Chanderi & Chikankari", photo: image.product[1] },
  { name: "Dresses", craft: "Evening & Midi Silhouettes", photo: "/images/dresses-category.jpg" },
  { name: "Tops", craft: "Organza & Silk Blouses", photo: image.product[3] },
  { name: "Ethnic Wear", craft: "Anarkalis & Festive Sets", photo: "/images/dresses-category.jpg" },
  { name: "Western Wear", craft: "Tailored Co-ords & Blazers", photo: image.atelier },
];

const newArrivals = [
  { name: "Zari Handwoven Banarasi Saree", detail: "Sarees · Deep Aubergine", price: "₹14,850", photo: image.product[0] },
  { name: "Sage Chanderi Zardozi Kurti", detail: "Kurtis · Muted Sage", price: "₹4,250", photo: image.product[1] },
  { name: "Plum Draped Silk Midi Dress", detail: "Dresses · Deep Aubergine", price: "₹6,900", photo: image.product[2] },
  { name: "Champagne Embroidered Organza Top", detail: "Tops · Champagne Gold", price: "₹3,450", photo: image.product[3] },
];

const bestSellers = [
  { name: "Ivory & Gold Kanjeevaram Saree", detail: "Sarees · Warm Ivory", price: "₹18,500", photo: image.product[2] },
  { name: "Aubergine Silk Georgette Anarkali", detail: "Ethnic Wear · Deep Aubergine", price: "₹11,200", photo: image.product[3] },
  { name: "Ivory Tailored Linen Co-ord Set", detail: "Western Wear · Warm Ivory", price: "₹5,800", photo: image.atelier },
  { name: "Lucknowi Chikankari Straight Kurta", detail: "Kurtis · Warm Ivory", price: "₹4,650", photo: image.product[1] },
];

function SectionHeading({ eyebrow, title, link }: { eyebrow: string; title: string; link?: string }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{link && <Link className="text-link" href="#categories">{link}<ArrowRight size={15} /></Link>}</div>;
}

function ProductGrid({ products }: { products: typeof newArrivals }) {
  return <div className="product-grid">{products.map((product) => <article className="product-card" key={product.name}>
    <Link className="product-photo" href="#categories" style={{ backgroundImage: `url("${product.photo}")` }} aria-label={product.name}>
      <span className="product-badge">New</span><span className="quick-view">Quick View</span>
    </Link>
    <button className="heart-button" aria-label={`Add ${product.name} to wishlist`}><Heart size={17} /></button>
    <div className="product-info"><p className="product-detail">{product.detail}</p><h3>{product.name}</h3><p className="product-price">{product.price}</p></div>
  </article>)}</div>;
}

export default function HomePage() {
  return <div className="storefront">
    <section className="hero" id="top" style={{ backgroundImage: `url("${image.hero}")` }}>
      <div className="hero-shade" /><Container className="hero-inner"><div className="hero-copy"><p className="hero-kicker">The New Collection</p><span className="hero-rule" /><h1>Style That<br /><em>Tells Your Story.</em></h1><p className="hero-description">Discover beautiful styles crafted for every occasion.</p><div className="hero-actions"><Link className="button button-light" href="#categories">Explore Collection <ArrowUpRight size={16} /></Link><Link className="hero-secondary" href="#new-arrivals">Discover New Arrivals <ArrowRight size={15} /></Link></div></div><div className="hero-index">01 <span /> 03</div></Container>
    </section>

    <section className="category-section" id="categories"><Container><SectionHeading eyebrow="Curated Wardrobes" title="Shop by Category" /><p className="section-intro">Six signature silhouettes blending heritage Indian textiles with contemporary international tailoring.</p><div className="category-grid">{categories.map((category, i) => <Link href="#new-arrivals" id={`category-${category.name.toLowerCase().replaceAll(" ", "-")}`} className="category-card" key={category.name}><div className="category-photo" style={{ backgroundImage: `url("${category.photo}")` }}><span className="category-number">0{i + 1}</span><span className="category-arrow"><ArrowUpRight size={17} /></span></div><div className="category-meta"><div><h3>{category.name}</h3><p>{category.craft}</p></div><ArrowRight size={15} /></div></Link>)}</div></Container></section>

    <section className="product-section" id="new-arrivals"><Container><SectionHeading eyebrow="Fresh From The Atelier" title="New Arrivals" link="View All New Arrivals" /><ProductGrid products={newArrivals} /></Container></section>

    <section className="occasion-banner" style={{ backgroundImage: `url("${image.hero}")` }}><div className="occasion-shade" /><Container className="occasion-content"><p className="eyebrow">Seasonal & Occasion Edit</p><h2>Heirloom Craft for<br /><em>Celebrations.</em></h2><p>Luminous zari weaves, hand-finished Anarkalis, and timeless drapes curated for weddings and festive evenings across India.</p><Link className="button button-light" href="#best-sellers">Shop Collection <ArrowUpRight size={16} /></Link></Container></section>

    <section className="product-section bestseller-section" id="best-sellers"><Container><SectionHeading eyebrow="Loved by You" title="Most Loved" link="View All" /><ProductGrid products={bestSellers} /></Container></section>

    <section className="philosophy-section"><Container className="philosophy-layout"><div className="atelier-photo" style={{ backgroundImage: `url("${image.atelier}")` }}><span>Made with intention</span></div><div className="philosophy-copy"><p className="eyebrow">Our Philosophy</p><h2>Where Elegance<br />Meets <em>Everyday Fashion.</em></h2><p className="philosophy-body">At Anavi&apos;s Creation, we believe every woman deserves to feel confident, beautiful and unique. Discover thoughtfully selected styles that celebrate elegance, comfort and individuality.</p><div className="values"><div><span className="value-mark">✳</span><div><h3>Single-House Craftsmanship</h3><p>Every garment is designed and quality-checked exclusively under the Anavi&apos;s Creation label.</p></div></div><div><span className="value-mark">✳</span><div><h3>Seamless Indian Shopping</h3><p>OTP-secured accounts, live order tracking, and easy returns & exchanges.</p></div></div></div><Link className="text-link" href="#journal">Discover Our Story <ArrowRight size={15} /></Link></div></Container></section>

    <section className="stories-section"><Container><SectionHeading eyebrow="Patron Stories" title="Loved Across India" /><div className="story-grid">{[
      { quote: "The Banarasi silk drape arrived impeccably folded in ivory tissue. The aubergine shade looks even richer in natural daylight.", name: "Ananya Deshmukh", city: "Mumbai" },
      { quote: "Tailoring on the Chanderi kurti is effortless. Breathable fabric for Bengaluru weather with subtle zardozi that transitions to dinner.", name: "Meera Krishnan", city: "Bengaluru" },
      { quote: "Ordered the linen co-ord set for a work trip. OTP checkout via UPI was instant and size exchange was handled smoothly.", name: "Rhea Kapoor", city: "New Delhi" },
    ].map((story) => <article className="story-card" key={story.name}><div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star size={13} fill="currentColor" key={i} />)}</div><p className="story-quote">“{story.quote}”</p><div className="story-author"><span>{story.name}</span><span>Sample Review · {story.city}</span></div></article>)}</div></Container></section>

    <section className="journal-section" id="journal"><Container className="journal-layout"><div><p className="eyebrow">The Atelier Journal</p><h2>Stay Inspired.<br /><em>Stay Stylish.</em></h2><p>Discover new collections, fashion inspiration and the latest updates from Anavi&apos;s Creation.</p></div><form className="subscribe-form"><label htmlFor="journal-email">Join our journal</label><div><input id="journal-email" type="email" placeholder="Email address" /><button type="button" aria-label="Subscribe"><ArrowRight size={18} /></button></div><small>By subscribing, you agree to receive updates from Anavi&apos;s Creation.</small></form></Container></section>

    <footer className="site-footer"><Container><div className="footer-top"><div className="footer-brand"><p>Elegance in Every Thread.</p><div className="social-links"><Link href="#journal">Instagram</Link><Link href="#journal">Facebook</Link><Link href="#journal">Pinterest</Link></div></div><div className="footer-column"><h3>Quick Links</h3><Link href="#">Home</Link><Link href="#">About Us</Link><Link href="#">Contact Us</Link></div><div className="footer-column"><h3>Shop</h3><Link href="#categories">Sarees</Link><Link href="#categories">Kurtis</Link><Link href="#categories">Dresses</Link><Link href="#categories">Tops</Link><Link href="#categories">Ethnic Wear</Link><Link href="#categories">Western Wear</Link></div><div className="footer-column"><h3>Customer Support</h3><Link href="#">My Account</Link><Link href="#">My Orders</Link><Link href="#">Wishlist</Link><Link href="#">Shipping Policy</Link><Link href="#">Return & Exchange Policy</Link><Link href="#">Privacy Policy</Link><Link href="#">Terms & Conditions</Link></div></div><div className="footer-bottom"><span>© 2026 Anavi&apos;s Creation. All rights reserved.</span><span>Made for the moments that matter.</span></div></Container></footer>
  </div>;
}
