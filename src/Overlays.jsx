import { useState } from 'react';
import { products, plans } from './data.js';
import { Art } from './Cards.jsx';
import { money, unit, load } from './utils.js';

export function Drawer({ cart, qty, wishCount, close, open }) {
  const rows = Object.keys(cart).map(key => {
    const [i, type] = key.split('_');
    const p = products[i];
    return p && { key, p, sub: type === 'sub', total: unit(p, type === 'sub') * cart[key] };
  }).filter(Boolean);
  const total = rows.reduce((a, r) => a + r.total, 0);
  const go = type => { close(); open(type); };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 26 }}>Your Basket</h2>
        <button className="close" onClick={close}>✕</button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', margin: '10px 0' }}>
        {rows.map(r => (
          <div className="cartrow" key={r.key}>
            <div>
              <strong>{r.p[0]}</strong>
              <div className="muted">{r.sub ? 'Daily Morning Subscription' : 'One-Time Order'} · {money(r.total)}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button onClick={() => qty(r.key, -1)}>−</button>
              <span>{cart[r.key]}</span>
              <button onClick={() => qty(r.key, 1)}>+</button>
            </div>
          </div>
        ))}
        {!rows.length && <p className="muted" style={{ marginTop: 24 }}>Your dairy basket is currently empty.</p>}
      </div>
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700, marginBottom: 14 }}>
          <span>Total</span><span>{money(total)}</span>
        </div>
        {total > 0 && <button style={{ width: '100%', marginBottom: 8 }} onClick={() => go('checkout')}>Proceed to Morning Checkout →</button>}
        <button className="outline" style={{ width: '100%' }} onClick={() => go('wishlist')}>View Wishlist ({wishCount})</button>
      </div>
    </>
  );
}

export function ModalBody({ type, arg, open, close, notify, add, wish, toggleWish, cart, setCart }) {
  const [query, setQuery] = useState('');

  if (type === 'detail') {
    const p = products[arg];
    return (
      <>
        <Art p={p} style={{ background: p[8], borderRadius: 12, marginBottom: 14 }} />
        <span className="eyebrow">{p[1]} · {p[2]}</span>
        <h2>{p[0]}</h2>
        <p>{p[5]}</p>
        <p><strong>{money(p[3])}</strong> · <span className="stars">★ {p[4]} / 5</span></p>
        <button onClick={() => { add(arg); close(); }}>Add to Cart</button>
      </>
    );
  }
  if (type === 'lab') return (
    <>
      <span className="eyebrow">Live Farm Transparency</span>
      <h2>Today's Morning Batch Report</h2>
      <p className="muted">Batch #GIR-HYD-042 · Harvested 4:30 AM · Chilled to 3.8°C</p>
      <div className="lab-grid">
        {[['A2 Beta-Casein', '100% Verified'], ['Natural Fat', '4.6%'], ['SNF Level', '8.9%'], ['Antibiotics / Urea', '0.00% (Clear)']].map(([a, b]) => (
          <div className="lab-card" key={a}><span>{a}</span><strong>{b}</strong></div>
        ))}
      </div>
      <p className="muted">Every glass bottle carries a tamper-evident seal traced directly to our single-origin Gir herd.</p>
    </>
  );
  if (type === 'wishlist') return (
    <>
      <h2>Saved Wishlist</h2>
      {wish.map(i => (
        <div className="cartrow" key={i}>
          <span><strong>{products[i][0]}</strong> · {money(products[i][3])}</span>
          <div>
            <button onClick={() => add(i)}>Add</button>
            <button onClick={() => toggleWish(i)}>Remove</button>
          </div>
        </div>
      ))}
      {!wish.length && <p className="muted">No saved items yet.</p>}
    </>
  );
  if (type === 'search') return (
    <>
      <h2>Search Dairy</h2>
      <input placeholder="Search A2 milk, Bilona ghee, paneer…" value={query} onChange={e => setQuery(e.target.value)} autoFocus />
      <div style={{ marginTop: 12 }}>
        {products.map((p, i) => p[0].toLowerCase().includes(query.toLowerCase()) && (
          <div className="cartrow" key={i}>
            <span><strong>{p[0]}</strong> · {money(p[3])}</span>
            <button onClick={() => open('detail', i)}>View</button>
          </div>
        ))}
      </div>
    </>
  );
  if (type === 'account') {
    const save = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      localStorage.setItem('agriName', f.get('name'));
      localStorage.setItem('agriEmail', f.get('email'));
      close();
      notify('Profile saved on this device');
    };
    return (
      <>
        <h2>Customer Account</h2>
        <p className="muted">Local demo profile stored on this device.</p>
        <form onSubmit={save}>
          <p><input name="name" placeholder="Full name" required defaultValue={localStorage.getItem('agriName') || ''} /></p>
          <p><input name="email" type="email" placeholder="Email address" required defaultValue={localStorage.getItem('agriEmail') || ''} /></p>
          <button type="submit">Save Profile</button>
        </form>
      </>
    );
  }
  if (type === 'checkout') {
    const place = e => {
      e.preventDefault();
      const id = 'AG' + Date.now().toString().slice(-7);
      localStorage.setItem('agriOrder', JSON.stringify({ id, items: cart, status: 'Scheduled for 6:30 AM drop (demo)' }));
      setCart({});
      open('confirmed', id);
    };
    return (
      <>
        <h2>Morning Delivery Checkout</h2>
        <p className="muted">Demo storefront — no real payment is processed.</p>
        <form onSubmit={place}>
          <p><input placeholder="Full name" required /></p>
          <p><input placeholder="House / Flat No., Area, Hyderabad" required /></p>
          <p><input placeholder="Mobile number" type="tel" required /></p>
          <button type="submit">Confirm 7 AM Delivery Order</button>
        </form>
      </>
    );
  }
  if (type === 'confirmed') return (
    <>
      <span className="eyebrow">Order Confirmed</span>
      <h2>Thank You!</h2>
      <p>Demo order <strong>{arg}</strong> has been scheduled for morning doorstep delivery.</p>
    </>
  );
  if (type === 'orders') {
    const o = load('agriOrder', null);
    return (
      <>
        <h2>Order Tracking</h2>
        <p>{o ? <><strong>{o.id}</strong> — {o.status}</> : 'No orders placed on this device yet.'}</p>
      </>
    );
  }
  if (type === 'plan') {
    const p = plans[arg.i];
    return (
      <>
        <span className="eyebrow">Subscription Active</span>
        <h2>{p[0]}</h2>
        <p>{arg.q} unit(s) · <strong>{money(p[3] * arg.q)}</strong> / {p[2]}</p>
        <p>First morning delivery starts on <strong>{arg.date}</strong>.</p>
        <button className="outline" onClick={() => { localStorage.removeItem('agriPlan'); close(); notify('Subscription paused'); }}>Cancel Subscription</button>
      </>
    );
  }
  if (type === 'support') return (
    <><h2>Customer Concierge</h2><p>Demo storefront: connect your WhatsApp Business or support email before going live.</p></>
  );
  return (
    <><h2>{arg}</h2><p>Demo storefront: replace this placeholder with your verified business and delivery policy before launch.</p></>
  );
}
