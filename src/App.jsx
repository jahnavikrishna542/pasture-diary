import React, { useEffect, useMemo, useRef, useState } from "react";
import "./styles/agridairy.css";
import {
  PRODUCTS,
  CATS,
  PLANS,
  REVIEWS,
  productImage,
  formatMoney,
} from "./data/dairyData";

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [category, setCategory] = useState("All");
  const [navOpen, setNavOpen] = useState(false);
  const [cart, setCart] = useState(() => readJson("agriCart", {}));
  const [wish, setWish] = useState(() => readJson("agriWish", []));
  const [reviewIdx, setReviewIdx] = useState(0);
  const [modalView, setModalView] = useState(null); // null | { type: ... }
  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [planState, setPlanState] = useState(() =>
    PLANS.map(() => ({ qty: "1", start: "" }))
  );

  const timerRef = useRef(null);

  const notify = (msg) => {
    setNotice(msg);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setNotice(""), 2300);
  };

  useEffect(() => {
    localStorage.setItem("agriCart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("agriWish", JSON.stringify(wish));
  }, [wish]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setModalView(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, n) => sum + n, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () =>
      Object.entries(cart).reduce(
        (sum, [idx, qty]) => sum + (PRODUCTS[Number(idx)]?.price || 0) * qty,
        0
      ),
    [cart]
  );

  const addToCart = (idx) => {
    setCart((prev) => ({ ...prev, [idx]: (prev[idx] || 0) + 1 }));
    notify(`${PRODUCTS[idx].name} added to cart`);
  };

  const changeQty = (idx, delta) => {
    setCart((prev) => {
      const nextQty = (prev[idx] || 0) + delta;
      const copy = { ...prev };
      if (nextQty <= 0) delete copy[idx];
      else copy[idx] = nextQty;
      return copy;
    });
  };

  const toggleWish = (idx) => {
    const exists = wish.includes(idx);
    setWish((prev) => (exists ? prev.filter((x) => x !== idx) : [...prev, idx]));
    notify(exists ? "Removed from wishlist" : "Saved to wishlist");
  };

  const subscribePlan = (idx) => {
    const { qty, start } = planState[idx];
    if (!start) {
      notify("Choose a start date");
      return;
    }
    const q = Number(qty);
    const plan = PLANS[idx];
    const saved = {
      name: plan.name,
      quantity: q,
      start,
      price: plan.price * q,
      period: plan.period,
    };
    localStorage.setItem("agriPlan", JSON.stringify(saved));
    setModalView({ type: "subscribed", plan: saved });
  };

  const savedOrder = readJson("agriOrder", null);

  return (
    <>
      <nav className="nav">
        <a className="brand" href="#home">
          ♧ AgriDairy<small>PURE · NATURAL · ORGANIC</small>
        </a>

        <div className={`navlinks ${navOpen ? "open" : ""}`} id="navlinks">
          <a href="#home" onClick={() => setNavOpen(false)}>Home</a>
          <a href="#shop" onClick={() => setNavOpen(false)}>Shop Dairy</a>
          <a href="#farm" onClick={() => setNavOpen(false)}>Our Farm</a>
          <a href="#story" onClick={() => setNavOpen(false)}>Our Story</a>
          <a href="#plans" onClick={() => setNavOpen(false)}>Subscription</a>
          <a href="#contact" onClick={() => setNavOpen(false)}>Contact</a>
        </div>

        <div className="actions">
          <button
            type="button"
            className="outline mobile"
            onClick={() => setNavOpen((o) => !o)}
          >
            ☰
          </button>
          <button
            type="button"
            className="outline"
            aria-label="Search"
            onClick={() => {
              setSearchQuery("");
              setModalView({ type: "search" });
            }}
          >
            ⌕
          </button>
          <button
            type="button"
            className="outline"
            aria-label="Account"
            onClick={() => setModalView({ type: "account" })}
          >
            ♙
          </button>
          <button
            type="button"
            className="outline"
            aria-label="Cart"
            onClick={() => setModalView({ type: "cart" })}
          >
            🛒 <span>{cartCount}</span>
          </button>
          <a className="btn shopnav" href="#shop">
            Shop Now →
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-inner">
          <div className="eyebrow">The AgriDairy collection</div>
          <h1>
            Pure by Nature.<br />Rich in <em>Every Drop.</em>
          </h1>
          <p>
            Experience farm-fresh, naturally nourishing dairy crafted with care and delivered
            straight to your doorstep.
          </p>
          <a className="btn" href="#shop">
            Shop Premium Dairy →
          </a>
          <a className="btn outline" href="#farm">
            Explore Our Farm
          </a>
          <div className="quality">
            ✦ &nbsp; FARM FRESH &nbsp; · &nbsp; CAREFULLY CRAFTED &nbsp; · &nbsp; HOME DELIVERY
          </div>
        </div>
      </section>

      <section className="section" id="shop">
        <div className="center">
          <div className="eyebrow">The boutique</div>
          <h2>Our Premium Dairy Collection</h2>
        </div>

        <div className="filters">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              className={c === category ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="products">
          {PRODUCTS.map((p, i) =>
            category === "All" || p.category === category ? (
              <article className="product" key={p.name}>
                <img src={productImage(p.photoId)} alt={p.name} />
                <button
                  type="button"
                  className="wish"
                  aria-label="Wishlist"
                  onClick={() => toggleWish(i)}
                >
                  {wish.includes(i) ? "♥" : "♡"}
                </button>
                <div className="info">
                  <span className="tag">Farm fresh</span>
                  <h3
                    style={{ cursor: "pointer" }}
                    onClick={() => setModalView({ type: "detail", index: i })}
                  >
                    {p.name}
                  </h3>
                  <p>{p.desc}</p>
                  <span>{p.unit}</span>
                  <span className="stars">★ {p.rating} / 5</span>
                  <div className="price">{formatMoney(p.price)}</div>
                  <button type="button" className="add" onClick={() => addToCart(i)}>
                    Add to Cart
                  </button>
                </div>
              </article>
            ) : null
          )}
        </div>
      </section>

      <section className="farm" id="farm">
        <div className="copy" id="story">
          <div className="eyebrow">Our farm story</div>
          <h2>From Our Green Pastures to Your Family.</h2>
          <p>
            Our farm-to-home vision celebrates healthy pastures, responsible animal care and
            traditional dairy craftsmanship. Discover the journey behind every bottle.
          </p>
          <a className="btn" href="#journey">
            Explore the journey →
          </a>
        </div>
      </section>

      <section className="benefits">
        <div className="section">
          <div className="center">
            <div className="eyebrow">The AgriDairy promise</div>
            <h2>Why Choose Us?</h2>
          </div>
          <div className="features">
            <div className="feature">
              <div className="symbol">♧</div>
              <h3>Farm Fresh</h3>From pasture to plate
            </div>
            <div className="feature">
              <div className="symbol">♧</div>
              <h3>Nourishing Dairy</h3>Everyday goodness
            </div>
            <div className="feature">
              <div className="symbol">♢</div>
              <h3>Hygienic Processing</h3>Care at every step
            </div>
            <div className="feature">
              <div className="symbol">♧</div>
              <h3>Doorstep Delivery</h3>Convenient and fresh
            </div>
          </div>
        </div>
      </section>

      <section className="section center" id="journey">
        <div className="eyebrow">Our process</div>
        <h2>Farm-to-Home Journey</h2>
        <div className="steps">
          <div className="step"><b>1</b><h3>Green Pastures</h3></div>
          <div className="step"><b>2</b><h3>Responsible Milking</h3></div>
          <div className="step"><b>3</b><h3>Quality Testing</h3></div>
          <div className="step"><b>4</b><h3>Fresh Packaging</h3></div>
          <div className="step"><b>5</b><h3>Home Delivery</h3></div>
        </div>
      </section>

      <section className="section" id="plans">
        <div className="center">
          <div className="eyebrow">Freshness on repeat</div>
          <h2>Subscription Plans</h2>
        </div>
        <div className="plans">
          {PLANS.map((plan, i) => (
            <div className="plan" key={plan.name}>
              {plan.popular && <span className="eyebrow">Most popular</span>}
              <h3>{plan.name}</h3>
              <p>{formatMoney(plan.price)} / {plan.period} · base plan</p>
              <label>
                Quantity
                <select
                  value={planState[i].qty}
                  onChange={(e) =>
                    setPlanState((prev) =>
                      prev.map((item, idx) => (idx === i ? { ...item, qty: e.target.value } : item))
                    )
                  }
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </label>
              <label>
                Start date
                <input
                  type="date"
                  value={planState[i].start}
                  onChange={(e) =>
                    setPlanState((prev) =>
                      prev.map((item, idx) => (idx === i ? { ...item, start: e.target.value } : item))
                    )
                  }
                />
              </label>
              <button type="button" onClick={() => subscribePlan(i)}>
                Subscribe Now
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="promo">
        <div className="eyebrow">The premium collection</div>
        <h2>Experience the Luxury of Freshness.</h2>
        <a href="#shop" className="btn">Discover Our Collection →</a>
      </section>

      <section className="section center">
        <div className="eyebrow">Customer stories · sample reviews</div>
        <h2>What Our Customers Say</h2>
        <div className="review">
          <div className="stars">★★★★★</div>
          {REVIEWS[reviewIdx][0]}
          <small>— {REVIEWS[reviewIdx][1]}</small>
        </div>
        <button
          type="button"
          className="outline"
          style={{ color: "#173F35", marginRight: 8 }}
          onClick={() => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
        >
          ←
        </button>
        <button
          type="button"
          className="outline"
          style={{ color: "#173F35" }}
          onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}
        >
          →
        </button>
      </section>

      <footer id="contact">
        <div className="footergrid">
          <div>
            <div className="brand">♧ AgriDairy<small>PURE · NATURAL · ORGANIC</small></div>
            <p>Farm-to-home dairy boutique.</p>
          </div>
          <div>
            <b>Quick links</b>
            <a href="#shop">Shop Dairy</a>
            <a href="#farm">Our Farm</a>
            <a href="#plans">Subscriptions</a>
          </div>
          <div>
            <b>Customer support</b>
            <a href="#contact" onClick={(e) => { e.preventDefault(); setModalView({ type: "orders" }); }}>
              Track Order
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); setModalView({ type: "support" }); }}>
              Contact
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); setModalView({ type: "policy", title: "Delivery information" }); }}>
              Delivery information
            </a>
          </div>
          <div>
            <b>Newsletter</b>
            <p>Receive collection updates.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const email = new FormData(e.currentTarget).get("email");
                localStorage.setItem("agriNewsletter", String(email || ""));
                notify("Newsletter signup saved locally");
                e.currentTarget.reset();
              }}
            >
              <input type="email" name="email" placeholder="Email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <hr style={{ border: 0, borderTop: "1px solid #C5A46D66", margin: "25px 0" }} />
        <small>© 2026 AgriDairy · Demo storefront</small> &nbsp;
        <a style={{ display: "inline" }} href="#contact" onClick={(e) => { e.preventDefault(); setModalView({ type: "policy", title: "Privacy policy" }); }}>
          Privacy
        </a>{" "}
        ·{" "}
        <a style={{ display: "inline" }} href="#contact" onClick={(e) => { e.preventDefault(); setModalView({ type: "policy", title: "Terms & conditions" }); }}>
          Terms
        </a>
      </footer>

      {modalView && (
        <div
          className="overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalView(null);
          }}
        >
          <div className="modal">
            <button type="button" className="close" onClick={() => setModalView(null)}>
              ✕
            </button>

            {modalView.type === "detail" && (() => {
              const p = PRODUCTS[modalView.index];
              return (
                <>
                  <img
                    src={productImage(p.photoId)}
                    alt={p.name}
                    style={{ width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: 10 }}
                  />
                  <h2>{p.name}</h2>
                  <p>{p.desc} · {p.unit}</p>
                  <p>★ {p.rating} · {formatMoney(p.price)}</p>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(modalView.index);
                      setModalView(null);
                    }}
                  >
                    Add to Cart
                  </button>
                </>
              );
            })()}

            {modalView.type === "cart" && (
              <>
                <h2>Your Cart</h2>
                {Object.keys(cart).length ? (
                  Object.entries(cart).map(([idx, qty]) => {
                    const p = PRODUCTS[Number(idx)];
                    return (
                      <div className="cartrow" key={idx}>
                        <span>{p.name}<br />{formatMoney(p.price * qty)}</span>
                        <span>
                          <button type="button" onClick={() => changeQty(Number(idx), -1)}>−</button>{" "}
                          {qty}{" "}
                          <button type="button" onClick={() => changeQty(Number(idx), 1)}>+</button>
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <p>Your cart is empty.</p>
                )}
                <h3>Total: {formatMoney(cartTotal)}</h3>
                {cartTotal > 0 && (
                  <button type="button" onClick={() => setModalView({ type: "checkout" })}>
                    Checkout
                  </button>
                )}
                <p>
                  <button type="button" className="outline" onClick={() => setModalView({ type: "wishlist" })}>
                    Wishlist ({wish.length})
                  </button>
                </p>
              </>
            )}

            {modalView.type === "wishlist" && (
              <>
                <h2>Wishlist</h2>
                {wish.length ? (
                  wish.map((idx) => (
                    <div className="cartrow" key={idx}>
                      {PRODUCTS[idx].name}
                      <span>
                        <button type="button" onClick={() => addToCart(idx)}>Add</button>{" "}
                        <button type="button" onClick={() => toggleWish(idx)}>Remove</button>
                      </span>
                    </div>
                  ))
                ) : (
                  <p>No saved items.</p>
                )}
              </>
            )}

            {modalView.type === "search" && (
              <>
                <h2>Search dairy</h2>
                <input
                  placeholder="Search products…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <div>
                  {PRODUCTS.map((p, i) =>
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ? (
                      <div className="cartrow" key={p.name}>
                        <span>{p.name} · {formatMoney(p.price)}</span>
                        <button type="button" onClick={() => setModalView({ type: "detail", index: i })}>
                          View
                        </button>
                      </div>
                    ) : null
                  )}
                </div>
              </>
            )}

            {modalView.type === "account" && (
              <>
                <h2>Customer account</h2>
                <p className="muted">Local demo account, not a secure authentication service.</p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    localStorage.setItem("agriName", String(fd.get("customer") || ""));
                    localStorage.setItem("agriEmail", String(fd.get("email") || ""));
                    setModalView(null);
                    notify("Profile saved on this device");
                  }}
                >
                  <p>
                    <input
                      name="customer"
                      placeholder="Full name"
                      required
                      defaultValue={(localStorage.getItem("agriName") || "").replace(/[^a-zA-Z ]/g, "")}
                    />
                  </p>
                  <p>
                    <input
                      name="email"
                      type="email"
                      placeholder="Email address"
                      required
                      defaultValue={localStorage.getItem("agriEmail") || ""}
                    />
                  </p>
                  <button type="submit">Save profile</button>
                </form>
                <p>
                  <button type="button" className="outline" onClick={() => setModalView({ type: "wishlist" })}>
                    Wishlist
                  </button>
                </p>
              </>
            )}

            {modalView.type === "checkout" && (
              <>
                <h2>Checkout</h2>
                <p className="muted">Demo checkout — no payment will be collected.</p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const id = "AG" + Date.now().toString().slice(-7);
                    localStorage.setItem(
                      "agriOrder",
                      JSON.stringify({ id, items: cart, status: "Order received (demo)" })
                    );
                    setCart({});
                    setModalView({ type: "orderPlaced", id });
                  }}
                >
                  <p><input placeholder="Full name" required /></p>
                  <p><input placeholder="Delivery address" required /></p>
                  <p><input placeholder="Phone number" type="tel" required /></p>
                  <button type="submit">Place demo order</button>
                </form>
              </>
            )}

            {modalView.type === "orderPlaced" && (
              <>
                <h2>Order received</h2>
                <p>Demo order {modalView.id} has been saved on this device.</p>
              </>
            )}

            {modalView.type === "orders" && (
              <>
                <h2>Order tracking</h2>
                <p>
                  {savedOrder
                    ? `${savedOrder.id} — ${savedOrder.status}`
                    : "No orders saved on this device."}
                </p>
              </>
            )}

            {modalView.type === "subscribed" && (
              <>
                <h2>Subscription saved</h2>
                <p>
                  {modalView.plan.name} · {modalView.plan.quantity} unit(s) ·{" "}
                  {formatMoney(modalView.plan.price)} / {modalView.plan.period}
                </p>
                <p>Start: {modalView.plan.start}. Saved locally as a demo.</p>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem("agriPlan");
                    setModalView(null);
                    notify("Subscription removed");
                  }}
                >
                  Cancel subscription
                </button>
              </>
            )}

            {modalView.type === "support" && (
              <>
                <h2>Contact</h2>
                <p>This is a demo storefront. Connect your customer support email before launch.</p>
              </>
            )}

            {modalView.type === "policy" && (
              <>
                <h2>{modalView.title}</h2>
                <p>
                  Demo storefront: no real payments or deliveries are processed. Replace this section
                  with your verified business policy before launch.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {notice && <div id="notice">{notice}</div>}
    </>
  );
}