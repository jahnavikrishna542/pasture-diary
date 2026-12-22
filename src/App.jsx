import { useEffect, useState } from 'react';
import { products, cats, plans, reviews } from './data.js';
import { ProductCard, PlanCard } from './Cards.jsx';
import { ModalBody, Drawer } from './Overlays.jsx';
import { load } from './utils.js';

export default function App() {
  const [menu, setMenu] = useState(false);
  const [category, setCategory] = useState('All');
  const [subs, setSubs] = useState({});
  const [cart, setCart] = useState(() => load('agriCart', {}));
  const [wish, setWish] = useState(() => load('agriWish', []));
  const [modal, setModal] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [notice, setNotice] = useState(null);
  const [pin, setPin] = useState('');
  const [pinMsg, setPinMsg] = useState(null);
  const [ri, setRi] = useState(0);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  useEffect(() => localStorage.setItem('agriCart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('agriWish', JSON.stringify(wish)), [wish]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 2400);
    return () => clearTimeout(t);
  }, [notice]);
  useEffect(() => {
    const esc = e => { if (e.key === 'Escape') { setModal(null); setDrawer(false); } };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, []);

  const notify = text => setNotice({ text });
  const open = (type, arg) => setModal({ type, arg });
  const close = () => setModal(null);
  const link = (type, arg) => e => { e.preventDefault(); open(type, arg); };

  function add(i) {
    const key = `${i}_${subs[i] ? 'sub' : 'once'}`;
    setCart(c => ({ ...c, [key]: (c[key] || 0) + 1 }));
    notify(`${products[i][0]} (${subs[i] ? 'Daily Subscription' : 'One-Time'}) added`);
  }
  function qty(key, d) {
    setCart(c => {
      const next = { ...c, [key]: (c[key] || 0) + d };
      if (next[key] <= 0) delete next[key];
      return next;
    });
  }
  function toggleWish(i) {
    const had = wish.includes(i);
    setWish(had ? wish.filter(x => x !== i) : [...wish, i]);
    notify(had ? 'Removed from wishlist' : 'Saved to wishlist');
  }
  function checkPincode(e) {
    e.preventDefault();
    const v = pin.trim();
    const ok = /^500\d{3}$/.test(v);
    setPinMsg({ ok, text: ok
      ? `✓ Great news! Morning doorstep delivery before 7:00 AM is available for ${v}.`
      : 'We currently deliver before 7 AM across Hyderabad (500xxx). Enter a 500xxx pincode or contact us for expansion alerts.' });
  }
  function subscribe(i, q, date) {
    if (!date) return notify('Please select a start date');
    localStorage.setItem('agriPlan', JSON.stringify({ name: plans[i][0], quantity: q, start: date, price: plans[i][3] * q }));
    open('plan', { i, q, date });
  }
  function newsletter(e) {
    e.preventDefault();
    notify('Subscribed to AgriDairy farm notes');
    e.target.reset();
  }

  return (
    <>
  <div className="top">
    ✦ MILKED AT 4:30 AM · CHILLED TO 4°C · DELIVERED BEFORE 7:00 AM IN HYDERABAD ✦
  </div>

  <header className="nav">
    <a href="#hero" className="brand">
      <img src="images/gir-family.svg" alt="AgriDairy Logo" className="brand-mark" />
      <span>AgriDairy<small>PURE · A2 GIR · ORGANIC</small></span>
    </a>

    <nav className={`navlinks ${menu ? 'open' : ''}`} id="navlinks">
      <a href="#hero" onClick={() => setMenu(false)}>Home</a>
      <a href="#shop" onClick={() => setMenu(false)}>Shop Dairy</a>
      <a href="#farm" onClick={() => setMenu(false)}>Our Farm</a>
      <a href="#journey" onClick={() => setMenu(false)}>Quality &amp; Process</a>
      <a href="#plans" onClick={() => setMenu(false)}>Subscriptions</a>
      <a href="#footer" onClick={() => setMenu(false)}>Contact</a>
    </nav>

    <div className="actions">
      <button className="icon-btn" onClick={() => open('search')} aria-label="Search" title="Search Products">⌕</button>
      <button className="icon-btn" onClick={() => open('lab')} aria-label="Lab Report" title="Today's A2 Lab Report">🧪</button>
      <button className="icon-btn" onClick={() => open('account')} aria-label="Account" title="Customer Profile">♙</button>
      <button className="cart-btn" onClick={() => setDrawer(true)} aria-label="Cart">
        🛒 <span id="count">{count}</span>
      </button>
      <a href="#shop" className="btn shopnav">Shop Now →</a>
      <button className="mobile icon-btn" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
    </div>
  </header>

  <section className="hero" id="hero">
    <div className="hero-inner">
      <div className="hero-content">
        <span className="eyebrow">The Heritage Gir Cow Collection</span>
        <h1>Pure by Nature.<br />Rich in <em>Every Drop.</em></h1>
        <p>
          Ethically sourced A2 milk, hand-churned Vedic Bilona ghee, and artisan dairy from free-grazing Gir cows—delivered fresh to your doorstep every morning.
        </p>

        <div className="hero-cta">
          <a href="#shop" className="btn primary">Shop Premium Dairy →</a>
          <a href="#plans" className="btn outline">Start Daily Subscription</a>
        </div>

        <form className="pincode-box" onSubmit={checkPincode}>
          <input type="text" id="pincodeInput" maxLength="6" placeholder="Enter Hyderabad pincode (e.g. 500033)" required value={pin} onChange={e => setPin(e.target.value)} />
          <button type="submit">Check 7 AM Delivery</button>
        </form>
        <div className="pincode-result" style={{ color: pinMsg?.ok ? '#173F35' : '#A65032' }}>{pinMsg?.text}</div>

        <div className="quality">
          ✦ 100% A2 BETA-CASEIN · ANTIBIOTIC-FREE · GLASS BOTTLE PACKAGING ✦
        </div>
      </div>
    </div>
  </section>

  <section className="trust-strip">
    <div className="trust-inner">
      <div><strong>4:30 AM</strong><span>Fresh Morning Milking</span></div>
      <div><strong>4°C Cold-Chain</strong><span>Zero Preservatives</span></div>
      <div><strong>FSSAI &amp; Lab Tested</strong><span>28-Point Purity Check</span></div>
      <div><strong>Eco Glass Bottles</strong><span>Sanitized &amp; Reusable</span></div>
    </div>
  </section>

  <section className="section" id="shop">
    <div className="section-head">
      <div>
        <span className="eyebrow">The Boutique</span>
        <h2>Our Premium Dairy Collection</h2>
      </div>
      <div className="filters">
        {cats.map(c => <button key={c} className={c === category ? 'active' : ''} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
    </div>
    <div className="products">
      {products.map((p, i) => (category === 'All' || p[1] === category) && (
        <ProductCard key={i} p={p} isSub={!!subs[i]} wished={wish.includes(i)}
          onMode={v => setSubs({ ...subs, [i]: v })} onAdd={() => add(i)}
          onWish={() => toggleWish(i)} onDetail={() => open('detail', i)} />
      ))}
    </div>
  </section>

  <section className="section" id="farm">
    <div className="farm">
      <div className="gir-gallery">
        <img src="images/farm-background.png" alt="Gir mother cow with her calf in pasture" />
        <div className="gir-gallery-small">
          <img src="images/gir-calf.png" alt="Young Gir calf at our farm" />
          <img src="images/gir-illustration.png" alt="Illustrated Gir cow heritage art" />
        </div>
      </div>
      <div className="copy">
        <span className="eyebrow">Our Farm Story</span>
        <h2>From Our Green Pastures to Your Family.</h2>
        <p>
          At AgriDairy, calves always feed first. Our native Indian Gir cows graze freely on pesticide-free organic fodder, herbs, and open pastures—producing naturally sweet, easy-to-digest A2 milk rich in omega-3 and essential nutrients.
        </p>
        <div className="farm-badges">
          <span>🌿 Calf-First Ethical Milking</span>
          <span>☀️ Open-Pasture Grazing</span>
        </div>
        <button className="btn primary" onClick={() => open('lab')}>Inspect Today's Milk Lab Report →</button>
      </div>
    </div>
  </section>

  <section className="section">
    <div className="center">
      <span className="eyebrow">The AgriDairy Promise</span>
      <h2>Why Families Trust Our Dairy</h2>
    </div>
    <div className="features">
      <div className="feature">
        <div className="symbol">🌾</div>
        <h3>Single-Origin A2</h3>
        <p>Pure indigenous Gir herd with verified A2 protein genetics—never mixed or standardized.</p>
      </div>
      <div className="feature">
        <div className="symbol">🏺</div>
        <h3>Vedic Bilona Craft</h3>
        <p>Curd slow-churned bi-directionally in clay pots during Brahma Muhurta for golden ghee.</p>
      </div>
      <div className="feature">
        <div className="symbol">🧪</div>
        <h3>Daily Batch Testing</h3>
        <p>Every morning batch is tested for fat, SNF, and zero adulteration before bottling.</p>
      </div>
      <div className="feature">
        <div className="symbol">🌅</div>
        <h3>Silent 7 AM Drop</h3>
        <p>Contactless doorstep delivery in insulated bags before your morning tea or coffee.</p>
      </div>
    </div>
  </section>

  <section className="section journey-wrap" id="journey">
    <div className="center">
      <span className="eyebrow">Our Process</span>
      <h2>Farm-to-Home Journey</h2>
    </div>
    <div className="steps">
      <div className="step"><b>1</b><h3>Organic Grazing</h3><p>Herbal fodder &amp; clean water</p></div>
      <div className="step"><b>2</b><h3>Calf-First Milking</h3><p>Hygienic touch-free parlor</p></div>
      <div className="step"><b>3</b><h3>Instant Chilling</h3><p>Cooled to 4°C within 20 mins</p></div>
      <div className="step"><b>4</b><h3>Lab &amp; Glass Seal</h3><p>28-point purity verification</p></div>
      <div className="step"><b>5</b><h3>Doorstep by 7 AM</h3><p>Delivered fresh to your home</p></div>
    </div>
  </section>

  <section className="section" id="plans">
    <div className="center">
      <span className="eyebrow">Freshness on Repeat</span>
      <h2>Flexible Morning Subscription Plans</h2>
      <p className="subtext">Pause, skip, or modify your morning delivery anytime with one tap.</p>
    </div>
    <div className="plans">
      {plans.map((p, i) => <PlanCard key={i} p={p} onStart={(q, date) => subscribe(i, q, date)} />)}
    </div>
  </section>

  <section className="section">
    <div className="promo">
      <div>
        <span className="eyebrow">First-Time Trial Box</span>
        <h2>Experience 3 Days of Farm-Fresh A2 Milk.</h2>
        <p>Sample our signature Gir A2 Milk, Thick Curd, and Bilona Ghee at a special introductory price.</p>
      </div>
      <a href="#shop" className="btn primary">Explore Trial &amp; Collection →</a>
    </div>
  </section>

  <section className="section center">
    <span className="eyebrow">Customer Stories</span>
    <h2>What Hyderabad Families Say</h2>
    <div className="review-box">
      <button className="outline round-btn" onClick={() => setRi((ri + (-1) + reviews.length) % reviews.length)} aria-label="Previous review">←</button>
      <div className="review">
        <div className="stars">★★★★★</div>{reviews[ri][0]}<small>— {reviews[ri][1]}</small>
      </div>
      <button className="outline round-btn" onClick={() => setRi((ri + (1) + reviews.length) % reviews.length)} aria-label="Next review">→</button>
    </div>
  </section>

  <footer id="footer">
    <div className="footergrid">
      <div>
        <div className="brand">
          AgriDairy<small>PURE · A2 GIR · ORGANIC</small>
        </div>
        <p className="footer-desc">
          Artisanal farm-to-home A2 dairy crafted with reverence for native Gir cattle and traditional Indian wellness.
        </p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <a href="#shop">Shop Dairy</a>
        <a href="#farm">Our Farm</a>
        <a href="#plans">Subscriptions</a>
        <a href="#journey">Quality Process</a>
      </div>
      <div>
        <h4>Customer Support</h4>
        <a href="#" onClick={link('orders')}>Track Order</a>
        <a href="javascript:void(0)" onClick={() => open('lab')}>Batch Lab Report</a>
        <a href="#" onClick={link('support')}>Contact Concierge</a>
        <a href="#" onClick={link('policy', 'Delivery Information')}>Delivery Areas</a>
      </div>
      <div>
        <h4>Farm Journal &amp; Offers</h4>
        <p className="footer-desc">Receive harvest notes, Bilona batch alerts, and seasonal offers.</p>
        <form className="newsletter-form" onSubmit={newsletter}>
          <input type="email" placeholder="Your email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© 2026 AgriDairy · Farm-to-Home A2 Boutique</span>
      <div>
        <a href="#" onClick={link('policy', 'Privacy Policy')}>Privacy</a> ·
        <a href="#" onClick={link('policy', 'Terms of Service')}>Terms</a>
      </div>
    </div>
  </footer>

      <div className={`overlay ${modal ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && close()}>
        <div className="modal">
          <button className="close" onClick={close}>✕</button>
          {modal && <ModalBody key={modal.type + modal.arg} {...modal} {...{ open, close, notify, add, wish, toggleWish, cart, setCart }} />}
        </div>
      </div>

      <div className={`drawer-overlay ${drawer ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && setDrawer(false)}>
        <aside className="drawer">
          <Drawer cart={cart} qty={qty} wishCount={wish.length} close={() => setDrawer(false)} open={open} />
        </aside>
      </div>

      <div id="notice" style={{ display: notice ? 'block' : 'none' }}>{notice?.text}</div>
    </>
  );
}
