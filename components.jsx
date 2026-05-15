/* eslint-disable */
const { useState, useEffect, useMemo, useRef } = React;

/* ================ small SVG icons ================ */
const Icon = {
  search: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
  ),
  arrow: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  ),
  back: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M11 5l-7 7 7 7" />
    </svg>
  ),
  star: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3 7h7l-5.5 4.5L18 22l-6-4-6 4 1.5-8.5L2 9h7z" />
    </svg>
  ),
  heart: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" />
    </svg>
  ),
  cart: (s = 16) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="20" r="1.6" /><circle cx="17" cy="20" r="1.6" />
      <path d="M3 4h2l3 12h11l2-8H6" />
    </svg>
  ),
  close: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
};

/* ================ background doodles ================ */
function BgDoodles() {
  return (
    <div className="bg-doodles" aria-hidden="true">
      <svg className="doodle d1" width="80" height="80" viewBox="0 0 80 80" style={{"--r":"-12deg"}}>
        <circle cx="40" cy="40" r="28" fill="var(--sun)" stroke="var(--ink)" strokeWidth="3"/>
        <circle cx="32" cy="36" r="3" fill="var(--ink)"/>
        <circle cx="48" cy="36" r="3" fill="var(--ink)"/>
        <path d="M30 48 Q40 56 50 48" stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </svg>
      <svg className="doodle d2" width="70" height="70" viewBox="0 0 70 70" style={{"--r":"15deg"}}>
        <path d="M35 6 L42 28 L66 28 L46 42 L54 64 L35 50 L16 64 L24 42 L4 28 L28 28 Z"
              fill="var(--coral)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round"/>
      </svg>
      <svg className="doodle d3" width="90" height="60" viewBox="0 0 90 60" style={{"--r":"-6deg"}}>
        <path d="M20 40 Q15 25 30 22 Q35 8 50 14 Q70 8 72 26 Q86 28 80 42 Q72 52 50 50 Q28 54 20 40 Z"
              fill="white" stroke="var(--ink)" strokeWidth="3"/>
      </svg>
      <svg className="doodle d4" width="64" height="64" viewBox="0 0 64 64" style={{"--r":"20deg"}}>
        <rect x="10" y="14" width="44" height="36" rx="4" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="3"/>
        <path d="M32 14 V50" stroke="var(--ink)" strokeWidth="3"/>
      </svg>
      <svg className="doodle d5" width="40" height="40" viewBox="0 0 40 40" style={{"--r":"0deg"}}>
        <circle cx="20" cy="20" r="6" fill="var(--grape)" stroke="var(--ink)" strokeWidth="3"/>
      </svg>
    </div>
  );
}

/* ================ NAV ================ */
function Nav({ query, setQuery, onNavClick, activeTab }) {
  const items = ["Home", "Books", "Categories", "Authors", "About"];
  return (
    <nav className="nav">
      <a href="#" className="logo" onClick={(e)=>{e.preventDefault(); onNavClick("Home");}}>
        <div className="logo-mark">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <path d="M5 6 H14 Q16 6 16 8 V26 Q16 24 14 24 H5 Z" fill="white" stroke="#1F1B3A" strokeWidth="2.5" strokeLinejoin="round"/>
            <path d="M27 6 H18 Q16 6 16 8 V26 Q16 24 18 24 H27 Z" fill="#FF6B6B" stroke="#1F1B3A" strokeWidth="2.5" strokeLinejoin="round"/>
            <circle cx="22.5" cy="14" r="1.5" fill="white"/>
          </svg>
        </div>
        <div className="logo-text">
          <div className="top">Goodwill</div>
          <div className="sub">Publishing House</div>
        </div>
      </a>

      <div className="nav-links">
        {items.map(it => (
          <a key={it} href="#" className={"nav-link" + (activeTab===it ? " active":"")}
             onClick={(e)=>{e.preventDefault(); onNavClick(it);}}>{it}</a>
        ))}
      </div>

      <div className="nav-search">
        <input
          placeholder="Search a book, author, or series…"
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
        />
        <button className="go" aria-label="Search">{Icon.search(16)}</button>
      </div>
    </nav>
  );
}

/* ================ HERO ================ */
function Hero({ onBrowse, onJoin }) {
  return (
    <section className="hero">
      <div>
        <div className="scribble" style={{ fontSize: 26, color: "var(--coral-deep)", transform: "rotate(-3deg)", display: "inline-block", marginBottom: 8 }}>
          Goodwill Publishing House presents…
        </div>
        <h1>
          Books that make
          {" "}<span className="pop">kids</span>{" "}
          <span className="underline">smile
            <svg viewBox="0 0 200 14" preserveAspectRatio="none" style={{height: 12}}>
              <path d="M2 8 Q 50 -2 100 6 T 198 8" stroke="var(--sun-deep)" strokeWidth="6" fill="none" strokeLinecap="round"/>
            </svg>
          </span>
          ,
          <br/>grown-ups grin.
        </h1>
        <p className="hero-sub">
          Hand-picked stories, giggle-loud comics, sticker-stuffed activity packs and bedtime classics — published with love for little readers everywhere.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={onBrowse}>
            Browse the bookshelf {Icon.arrow(16)}
          </button>
          <button className="btn btn-ghost" onClick={onJoin}>
            Join the reading club
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat"><div className="n">500+</div><div className="l">Books in print</div></div>
          <div className="stat"><div className="n">1M+</div><div className="l">Tiny readers</div></div>
          <div className="stat"><div className="n">4,200</div><div className="l">Classrooms</div></div>
        </div>
      </div>

      <div className="hero-art">
        <svg className="sparkle" style={{ top: 30, right: 50, width: 30, height: 30 }} viewBox="0 0 24 24">
          <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="var(--sun)" stroke="var(--ink)" strokeWidth="2"/>
        </svg>
        <svg className="sparkle" style={{ bottom: 60, left: 0, width: 22, height: 22, animationDuration: '12s' }} viewBox="0 0 24 24">
          <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2"/>
        </svg>

        <div className="book-stack">
          <div className="book b1">Once upon<br/>a time…</div>
          <div className="book b2">Big Sky,<br/>Bigger Dreams</div>
          <div className="book b3">The Pickle<br/>Thief</div>
          <div className="book b4">Read me!</div>
          <div className="book b5">★</div>
        </div>
      </div>
    </section>
  );
}

/* ================ FEATURED ROTATOR ================ */
function Featured({ items, onView }) {
  const [i, setI] = useState(0);
  const cur = items[i];
  const next = () => setI((i + 1) % items.length);
  const prev = () => setI((i - 1 + items.length) % items.length);

  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, [i, items.length]);

  return (
    <div className="section">
      <div className="featured" key={cur.id}>
        <div>
          <div className="label">{cur.label}</div>
          <h3>{cur.title}</h3>
          <div style={{ fontFamily: "Caveat", fontSize: 22, marginTop: 6, opacity: 0.95 }}>{cur.author}</div>
          <p className="desc" style={{ marginTop: 18 }}>{cur.desc}</p>
          <div className="feat-meta">
            <div className="item"><div className="l">AGE</div><div className="v">{cur.age}</div></div>
            <div className="item"><div className="l">PAGES</div><div className="v">{cur.pages}</div></div>
            <div className="item"><div className="l">FORMAT</div><div className="v">{cur.format}</div></div>
          </div>
          <div className="feat-actions">
            <button className="btn btn-secondary" onClick={() => onView(cur.bookId)}>
              View this book {Icon.arrow(16)}
            </button>
            <button className="btn btn-ghost" onClick={next}>Show me another</button>
          </div>
          <div className="featured-nav" style={{ marginTop: 32 }}>
            <div style={{ fontSize: 13, opacity: 0.85 }}>
              <strong style={{ fontFamily: "Fredoka" }}>{i + 1}</strong> / {items.length} · featured
            </div>
            <div className="featured-nav-btns">
              <button onClick={prev} aria-label="Previous">{Icon.back(16)}</button>
              <button onClick={next} aria-label="Next">{Icon.arrow(16)}</button>
            </div>
          </div>
        </div>

        <div className="featured-cover">
          <div className="big" style={{ background: cur.cover.bg }}>
            <span style={{ position: 'absolute', top: 16, right: 16, width: 28, height: 28, borderRadius: '50%', background: cur.cover.accent, border: '2px solid var(--ink)' }} />
            <div className="ft-title">{cur.title.split(":")[0]}</div>
            <div>
              <div className="ft-author">{cur.author}</div>
              <div style={{ marginTop: 8, fontFamily: 'Fredoka', fontSize: 12, opacity: 0.85, letterSpacing: '0.1em' }}>GOODWILL · KIDS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================ CATEGORY CARDS ================ */
function CategoryCards({ cats, onPick }) {
  return (
    <div className="cat-grid">
      {cats.map((c, idx) => (
        <div key={c.id} className="cat-card"
             style={{ background: c.color, color: ["var(--sun)","var(--leaf)","var(--sun-deep)"].includes(c.color) ? "var(--ink)" : "white" }}
             onClick={() => onPick(c.id)}>
          <div>
            <h4>{c.name}</h4>
            <div className="count">{c.count} books →</div>
          </div>
          <div className="icon-shape" style={{ background: idx % 2 === 0 ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.08)" }}/>
        </div>
      ))}
    </div>
  );
}

/* ================ BOOK CARD ================ */
function BookCard({ book, onView }) {
  return (
    <div className="book-card" onClick={() => onView(book)}>
      {book.ribbon && <div className="corner-tag">{book.ribbon}</div>}
      <div className="cover" style={{ background: book.cover.bg }}>
        <span className="age-chip">{book.age} yrs</span>
        <span className="cover-shape" style={{
          width: 60, height: 60, borderRadius: '50%',
          background: book.cover.accent, opacity: 0.85,
          left: -16, bottom: 36
        }}/>
        <span className="cover-shape" style={{
          width: 30, height: 30, borderRadius: '50%',
          background: book.cover.accent, opacity: 0.5,
          right: 22, top: 70
        }}/>
        <div className="cover-title">{book.title}</div>
        <div>
          <div className="cover-author">{book.author}</div>
          <div style={{ fontFamily: 'Fredoka', fontSize: 10, opacity: 0.8, letterSpacing: '0.08em', marginTop: 6 }}>
            GOODWILL
          </div>
        </div>
      </div>
      <div className="meta">
        <div className="title">{book.title}</div>
        <div className="author">by {book.author}</div>
        <button className="view-btn">View book {Icon.arrow(12)}</button>
      </div>
    </div>
  );
}

/* ================ MODAL ================ */
function BookModal({ book, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);
  if (!book) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>{Icon.close(16)}</button>

        <div className="modal-cover">
          <div className="big" style={{ background: book.cover.bg }}>
            <span style={{ position: 'absolute', top: 14, right: 14, width: 24, height: 24, borderRadius: '50%', background: book.cover.accent, border: '2px solid var(--ink)' }}/>
            <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 22, lineHeight: 1.05 }}>{book.title}</div>
            <div>
              <div style={{ fontFamily: 'Caveat', fontSize: 18 }}>{book.author}</div>
              <div style={{ fontFamily: 'Fredoka', fontSize: 10, opacity: 0.85, letterSpacing: '0.1em', marginTop: 6 }}>GOODWILL · KIDS</div>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <span className="age-chip">{book.age} yrs</span>
          <h2>{book.title}</h2>
          <div className="by">by {book.author}</div>
          <p className="desc">{book.blurb}</p>
          <div className="specs">
            <div className="spec"><div className="l">SERIES</div><div className="v">{book.series}</div></div>
            <div className="spec"><div className="l">PAGES</div><div className="v">{book.pages}</div></div>
            <div className="spec"><div className="l">LANGUAGE</div><div className="v">{book.lang}</div></div>
            <div className="spec"><div className="l">ISBN</div><div className="v">{book.isbn}</div></div>
          </div>

          <div className="where">Where to read it →</div>
          <div className="buy-row">
            <button className="buy-btn amazon" onClick={() => alert("Would redirect to Amazon listing.")}>
              {Icon.cart()} Buy on Amazon
            </button>
            <button className="buy-btn flipkart" onClick={() => alert("Would redirect to Flipkart listing.")}>
              {Icon.cart()} Buy on Flipkart
            </button>
            <button className="buy-btn others" onClick={() => alert("Would show local bookstores.")}>
              Find at a bookstore
            </button>
          </div>
          <div style={{ marginTop: 22, fontSize: 12, color: "var(--ink-soft)" }}>
            Goodwill Publishing House does not sell books directly — we hand them off to retailers we trust.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================ VALUES ================ */
function Values({ items }) {
  return (
    <div className="values">
      {items.map((v, i) => (
        <div key={i} className="value">
          <div className="vmark" style={{ background: v.color, color: ["var(--sun)","var(--leaf)"].includes(v.color)?"var(--ink)":"white" }}>{v.mark}</div>
          <h4>{v.title}</h4>
          <p>{v.desc}</p>
        </div>
      ))}
    </div>
  );
}

/* ================ READING CLUB ================ */
function ReadingClub() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="club" id="club">
      <svg className="balloon" style={{ top: -10, right: 30, width: 80, height: 100 }} viewBox="0 0 80 100">
        <ellipse cx="40" cy="40" rx="32" ry="36" fill="var(--coral)" stroke="var(--ink)" strokeWidth="3"/>
        <path d="M40 76 L40 96" stroke="var(--ink)" strokeWidth="2.5"/>
        <path d="M34 76 L46 76 L40 82 Z" fill="var(--coral-deep)" stroke="var(--ink)" strokeWidth="2.5"/>
      </svg>
      <div>
        <div className="scribble" style={{ fontSize: 24, transform: "rotate(-3deg)", display: "inline-block", color: "var(--coral-deep)" }}>
          Psst — friends only…
        </div>
        <h3>Join the Goodwill Reading Club</h3>
        <p>Get one free story-of-the-month, sneak peeks of upcoming books, printable colouring pages, and the occasional sticker-shaped surprise — straight to your inbox.</p>
        {!sent ? (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input
              type="email" required
              placeholder="A grown-up's email, please"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn btn-primary" type="submit">Sign me up! {Icon.arrow(16)}</button>
          </form>
        ) : (
          <div className="btn btn-secondary" style={{ pointerEvents: "none" }}>
            🎉 You're in! Check your inbox for a hello.
          </div>
        )}
      </div>
      <div className="mascot">
        <div className="face">
          <div className="cheek l"/><div className="cheek r"/>
          <div className="eye l"/><div className="eye r"/>
          <div className="mouth"/>
          <svg style={{ position: 'absolute', top: -28, left: '50%', transform: 'translateX(-50%) rotate(-12deg)' }} width="160" height="40" viewBox="0 0 160 40">
            <path d="M10 30 L80 5 L150 30 Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round"/>
            <circle cx="80" cy="5" r="6" fill="var(--sun)" stroke="var(--ink)" strokeWidth="2"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ================ FOOTER ================ */
function Footer() {
  return (
    <footer>
      <div className="top">
        <div className="brand-block">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--sun)", border: "3px solid white", display: "grid", placeItems: "center" }}>
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <path d="M5 6 H14 Q16 6 16 8 V26 Q16 24 14 24 H5 Z" fill="white" stroke="#1F1B3A" strokeWidth="2.5" strokeLinejoin="round"/>
                <path d="M27 6 H18 Q16 6 16 8 V26 Q16 24 18 24 H27 Z" fill="#FF6B6B" stroke="#1F1B3A" strokeWidth="2.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="logo-text">
              <div className="top">Goodwill</div>
              <div className="sub">Publishing House</div>
            </div>
          </div>
          <p>Hand-crafted children's books since 1998. Made in India · loved everywhere.</p>
          <div className="socials">
            <button aria-label="Instagram">IG</button>
            <button aria-label="Facebook">fb</button>
            <button aria-label="YouTube">YT</button>
            <button aria-label="X">𝕏</button>
          </div>
        </div>
        <div>
          <h5>Explore</h5>
          <ul>
            <li><a href="#">Picture Books</a></li>
            <li><a href="#">Chapter Books</a></li>
            <li><a href="#">Comics & Graphic</a></li>
            <li><a href="#">Activity Packs</a></li>
            <li><a href="#">Board Books</a></li>
          </ul>
        </div>
        <div>
          <h5>Goodwill</h5>
          <ul>
            <li><a href="#">Our story</a></li>
            <li><a href="#">Our authors</a></li>
            <li><a href="#">Press & news</a></li>
            <li><a href="#">For schools</a></li>
            <li><a href="#">Submit a manuscript</a></li>
          </ul>
        </div>
        <div>
          <h5>Help</h5>
          <ul>
            <li><a href="#">Find a bookstore</a></li>
            <li><a href="#">Bulk orders</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>
      </div>
      <div className="bottom">
        <div>© 2026 Goodwill Publishing House Pvt. Ltd. · All stories reserved.</div>
        <div>Privacy · Terms · Cookies</div>
      </div>
    </footer>
  );
}

Object.assign(window, { Nav, Hero, Featured, CategoryCards, BookCard, BookModal, Values, ReadingClub, Footer, BgDoodles, Icon });
