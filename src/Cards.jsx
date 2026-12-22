import { useState } from 'react';
import { money, unit } from './utils.js';

export const Art = ({ p, ...props }) => (
  <div className="product-art" {...props}>
    <span className="emoji">{p[6]}</span>
    <span className="art-caption">{p[7]}</span>
  </div>
);

export function ProductCard({ p, isSub, wished, onMode, onAdd, onWish, onDetail }) {
  return (
    <article className="product">
      <span className="badge-a2">100% A2 Gir</span>
      <Art p={p} style={{ background: p[8] }} onClick={onDetail} />
      <button className="wish" onClick={onWish} aria-label="Save to wishlist">{wished ? '♥' : '♡'}</button>
      <div className="info">
        <div className="meta-row"><span>{p[2]}</span><span className="stars">★ {p[4]}</span></div>
        <h3 onClick={onDetail}>{p[0]}</h3>
        <p>{p[5]}</p>
        {p[9] && (
          <div className="mode-toggle">
            <button className={!isSub ? 'selected' : ''} onClick={() => onMode(false)}>One-Time</button>
            <button className={isSub ? 'selected' : ''} onClick={() => onMode(true)}>Daily (-8%)</button>
          </div>
        )}
        <div className="price-row">
          <div className="price">{money(unit(p, isSub))} <small>{isSub ? '/ morning' : ''}</small></div>
        </div>
        <button className={`add ${isSub ? 'sub-active' : ''}`} onClick={onAdd}>
          {isSub ? 'Subscribe Morning Drop' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}

export function PlanCard({ p, onStart }) {
  const [q, setQ] = useState(1);
  const [date, setDate] = useState('');
  return (
    <div className={`plan ${p[4] ? 'popular' : ''}`}>
      <span className="eyebrow">{p[4] ? '★ Most Popular' : 'Flexible Plan'}</span>
      <h3>{p[0]}</h3>
      <p className="muted">{p[1]}</p>
      <div style={{ fontSize: 24, fontWeight: 700, margin: '8px 0' }}>{money(p[3])} <small className="muted">/ {p[2]}</small></div>
      <label>Bottles / Packs per delivery
        <select value={q} onChange={e => setQ(Number(e.target.value))}>
          {[1, 2, 3].map(n => <option key={n} value={n}>{n} Unit{n > 1 ? 's' : ''}</option>)}
        </select>
      </label>
      <label>Start Date
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </label>
      <button onClick={() => onStart(q, date)}>Start Subscription</button>
    </div>
  );
}
