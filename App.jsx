import { useMemo, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Studio Wireless Headphones", category: "Electronics", price: 1499, rating: 4.8, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85", description: "Enjoy rich, balanced sound and a comfortable fit for music, study and travel." },
  { id: 2, name: "Minimal Smart Watch", category: "Electronics", price: 2499, rating: 4.6, tag: "POPULAR", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", description: "A clean everyday watch design that complements both casual and formal outfits." },
  { id: 3, name: "Everyday Runner Sneakers", category: "Fashion", price: 1999, rating: 4.7, tag: "NEW", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", description: "Lightweight everyday sneakers with a sporty look and versatile styling." },
  { id: 4, name: "Canvas Travel Backpack", category: "Fashion", price: 899, rating: 4.5, tag: "", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", description: "A practical backpack for college, commuting and weekend trips." },
  { id: 5, name: "Classic Digital Camera", category: "Electronics", price: 5999, rating: 4.7, tag: "FEATURED", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85", description: "Capture memorable moments with a compact, classic camera-inspired design." },
  { id: 6, name: "Retro Sunglasses", category: "Fashion", price: 699, rating: 4.4, tag: "", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85", description: "A timeless accessory that adds a polished finish to your everyday look." },
  { id: 7, name: "Slim Everyday Laptop", category: "Electronics", price: 45999, rating: 4.8, tag: "PREMIUM", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85", description: "A sleek laptop style for work, learning and creative projects." },
  { id: 8, name: "Essential Cotton Tee", category: "Fashion", price: 499, rating: 4.3, tag: "", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", description: "A simple, easy-to-style tee designed for everyday comfort." },
  { id: 9, name: "Reusable Water Bottle", category: "Home", price: 399, rating: 4.5, tag: "ECO PICK", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85", description: "Keep your favourite drink close at home, at class or on the go." },
  { id: 10, name: "Modern Desk Lamp", category: "Home", price: 799, rating: 4.6, tag: "", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85", description: "A modern lamp to create a comfortable desk or bedside setup." },
  { id: 11, name: "Classic Everyday Wallet", category: "Fashion", price: 599, rating: 4.2, tag: "", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85", description: "A compact wallet-inspired accessory for keeping daily essentials together." },
  { id: 12, name: "Mechanical Style Keyboard", category: "Electronics", price: 1299, rating: 4.6, tag: "", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85", description: "A neat desktop keyboard for typing, studying and everyday productivity." }
];

const money = (price) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

function Header() {
  return <header className="site-header">
    <Link to="/" className="brand"><span className="brand-mark">s</span> shopease<span className="brand-dot">.</span></Link>
    <nav><Link to="/">Shop</Link><a href="#why-shop">Why ShopEase</a></nav>
    <a className="header-pill" href="#products">Explore collection <span>↗</span></a>
  </header>;
}

function ProductCard({ product }) {
  return <article className="product-card">
    <Link className="product-image-wrap" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
      {product.tag && <span className="tag">{product.tag}</span>}
      <img src={product.image} alt={product.name} loading="lazy" />
      <span className="image-arrow">↗</span>
    </Link>
    <div className="product-info">
      <div className="product-meta"><span>{product.category}</span><span>★ {product.rating}</span></div>
      <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
      <div className="product-bottom"><strong>{money(product.price)}</strong><Link to={`/product/${product.id}`} className="add-link">View item <span>→</span></Link></div>
    </div>
  </article>;
}

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = useMemo(() => {
    let result = products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase().trim()) &&
      (category === "All" || p.category === category)
    );
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, category, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  function updateSearch(value) { setSearch(value); setPage(1); }
  function updateCategory(value) { setCategory(value); setPage(1); }
  function updateSort(value) { setSort(value); setPage(1); }

  return <>
    <Header />
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> THE EVERYDAY EDIT</div>
          <h1>Good things.<br /><em>Great finds.</em></h1>
          <p>Thoughtful picks for your everyday life. Discover pieces you’ll love, at prices that feel right.</p>
          <a className="primary-button" href="#products">Shop the collection <span>↘</span></a>
          <div className="hero-note"><span className="note-stars">★★★★★</span><span>Loved by everyday explorers</span></div>
        </div>
        <div className="hero-art">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1300&q=90" alt="Warm, modern shopping boutique" />
          <div className="floating-card"><span className="floating-icon">✳</span><div><strong>Little things,</strong><br /><span>big happy moments.</span></div></div>
          <div className="hero-index">01 <span>/ 04</span></div>
        </div>
      </section>

      <section id="products" className="collection">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line"></span> MADE FOR YOUR EVERYDAY</div><h2>Find your <em>favourite.</em></h2></div>
          <p>Useful, lovely, and ready to make your day a little better.</p>
        </div>

        <div className="toolbar">
          <label className="search-box"><span>⌕</span><input value={search} onChange={e => updateSearch(e.target.value)} placeholder="Search products..." aria-label="Search products" />{search && <button className="clear-search" onClick={() => updateSearch("")} aria-label="Clear search">×</button>}</label>
          <div className="toolbar-right">
            <select value={category} onChange={e => updateCategory(e.target.value)} aria-label="Filter category">
              <option value="All">All categories</option><option value="Electronics">Electronics</option><option value="Fashion">Fashion</option><option value="Home">Home</option>
            </select>
            <select value={sort} onChange={e => updateSort(e.target.value)} aria-label="Sort products">
              <option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        <div className="results-row"><span>{filtered.length} products</span><span>CURATED FOR YOU <b>✳</b></span></div>
        {visible.length ? <div className="product-grid">{visible.map(p => <ProductCard key={p.id} product={p} />)}</div> : <div className="empty-state"><span>⌕</span><h3>No finds this time</h3><p>Try a different search or category.</p><button className="primary-button" onClick={() => { updateSearch(""); updateCategory("All"); }}>Clear filters ↗</button></div>}
        {filtered.length > perPage && <div className="pagination"><button disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Previous</button><div>{Array.from({ length: pages }, (_, i) => <button key={i + 1} className={`page-number ${page === i + 1 ? "active" : ""}`} onClick={() => setPage(i + 1)}>{String(i + 1).padStart(2, "0")}</button>)}</div><button disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next →</button></div>}
      </section>

      <section id="why-shop" className="benefits"><div><span>✳</span><h3>Thoughtfully picked</h3><p>Everyday essentials that earn their place.</p></div><div><span>↗</span><h3>Easy to explore</h3><p>Find what you need without the fuss.</p></div><div><span>♡</span><h3>Made for real life</h3><p>Good design, useful details, fair prices.</p></div></section>
    </main>
    <footer><Link to="/" className="brand"><span className="brand-mark">s</span> shopease<span className="brand-dot">.</span></Link><span>Little things. Better everyday.</span><span>© 2026 ShopEase</span></footer>
  </>;
}

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const [added, setAdded] = useState(false);

  if (!product) return <><Header /><main className="not-found"><div className="eyebrow">OOPS!</div><h1>We couldn't find that item.</h1><Link className="primary-button" to="/">Back to the shop ↗</Link></main></>;

  return <>
    <Header />
    <main className="detail-page">
      <button className="back-link" onClick={() => navigate(-1)}>← Back to collection</button>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> {product.category.toUpperCase()}</div>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span>★ {product.rating}</span> <span>·</span> Customer favourite</div>
          <div className="detail-price">{money(product.price)}</div>
          <p>{product.description}</p>
          <div className="detail-divider"></div>
          <div className="detail-feature"><span>✓</span> Carefully selected everyday essential</div>
          <div className="detail-feature"><span>✓</span> Simple style, easy to love</div>
          <button className="primary-button add-to-bag" onClick={() => setAdded(true)}>{added ? "Added to your bag ✓" : "Add to bag"} <span>↗</span></button>
          {added && <p className="success-message">Nice choice! This is a demo bag action; checkout is not connected.</p>}
          <p className="demo-note">Demo store · No real payment or order is processed.</p>
        </div>
      </div>
    </main>
    <footer><Link to="/" className="brand"><span className="brand-mark">s</span> shopease<span className="brand-dot">.</span></Link><span>Little things. Better everyday.</span><span>© 2026 ShopEase</span></footer>
  </>;
}

export default function App() {
  return <Routes><Route path="/" element={<Home />} /><Route path="/product/:id" element={<ProductDetails />} /></Routes>;
}
