/* eslint-disable */
const { useState, useMemo, useEffect, useRef } = React;
const { CATS, TOP_BAR, AGES: SHELF_AGES, FORMATS, SERIES, LANGS, BOOKS: SHELF_BOOKS } = window.SHELF_DATA;

/* ============== Top mega bar (sticky, with All Categories popover) ============== */
function ShelfMegaBar({ topPick, setTopPick, openMega, setOpenMega }) {
  const wrapRef = useRef(null);
  useEffect(() => {
    const onClick = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpenMega(false); };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);
  return (
    <div className="shelf-mega">
      <div className="all-cats" ref={wrapRef}>
        <button className="trigger" onClick={() => setOpenMega(o => !o)}>
          ☰ All Categories
        </button>
        {openMega && (
          <div className="megamenu">
            {CATS.map(c => (
              <button key={c.id}
                      className={topPick === c.id ? "on" : ""}
                      onClick={() => { setTopPick(c.id); setOpenMega(false); }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <span style={{ width: 24, height: 24, borderRadius: 8, background: c.color, display: "grid", placeItems: "center", border: "2px solid var(--ink)", color: "white", fontSize: 12 }}>{c.icon}</span>
                  {c.name}
                </span>
                <span className="arrow">{c.sub ? "›" : ""}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="top-cats">
        {TOP_BAR.map(t => (
          <button key={t.id}
                  className={topPick === t.id ? "on" : ""}
                  onClick={() => setTopPick(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============== Page hero ============== */
function ShelfHero({ catName, count }) {
  return (
    <div className="shelf-hero">
      <div>
        <div className="crumbs"><a href="index.html">Home</a> · <a href="#">Books</a> · <span>{catName}</span></div>
        <h1>{catName}</h1>
        <p className="desc">A hand-picked corner of the Goodwill bookshelf. Tap any cover to read the blurb, peek inside, and find it at your favourite bookstore.</p>
        <div className="stat-pills">
          <div className="pill"><span className="n">{count}</span>books in this shelf</div>
          <div className="pill"><span className="n">8</span>age groups</div>
          <div className="pill"><span className="n">5</span>languages</div>
        </div>
      </div>
      <div className="shelf-hero-art">
        <div className="stack-book b-1">Pickle<br/>Thief</div>
        <div className="stack-book b-2">Big Sky</div>
        <div className="stack-book b-3">Robo<br/>Robots</div>
        <div className="stack-book b-4">Cumin!</div>
      </div>
      <svg className="scribble-arrow" width="120" height="80" viewBox="0 0 120 80" fill="none">
        <path d="M5 40 Q40 5 80 30 Q100 40 95 60" stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="4 6"/>
        <path d="M85 50 L95 60 L100 48" stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="0" y="20" fontFamily="Caveat" fontSize="20" fill="var(--coral-deep)">{ }</text>
      </svg>
    </div>
  );
}

/* ============== Sidebar filters ============== */
function FilterGroup({ title, defaultOpen, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={"filter-group" + (open ? " open" : "")}>
      <button className="head" onClick={() => setOpen(o => !o)}>
        {title}
        <span className="chev">▾</span>
      </button>
      <div className="body">{children}</div>
    </div>
  );
}

function Sidebar({ filters, setFilters, counts, onClear }) {
  const toggleArr = (key, value) => {
    setFilters(f => {
      const cur = new Set(f[key]);
      if (cur.has(value)) cur.delete(value); else cur.add(value);
      return { ...f, [key]: Array.from(cur) };
    });
  };
  return (
    <aside className="sidebar">
      <h3>Apply Filters</h3>

      <FilterGroup title="Categories" defaultOpen={true}>
        {CATS.map(c => (
          <label key={c.id} className="check">
            <input type="checkbox" checked={filters.cats.includes(c.id)} onChange={() => toggleArr("cats", c.id)}/>
            <span>{c.name}</span>
            <span className="ct">{counts.cat[c.id] || 0}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Age">
        {SHELF_AGES.map(a => (
          <label key={a.id} className="check">
            <input type="checkbox" checked={filters.ages.includes(a.id)} onChange={() => toggleArr("ages", a.id)}/>
            <span>{a.label}</span>
            <span className="ct">{counts.age[a.id] || 0}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Format of Books">
        {FORMATS.map(f => (
          <label key={f.id} className="check">
            <input type="checkbox" checked={filters.formats.includes(f.id)} onChange={() => toggleArr("formats", f.id)}/>
            <span>{f.label}</span>
            <span className="ct">{counts.format[f.id] || 0}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Series">
        {SERIES.map(s => (
          <label key={s} className="check">
            <input type="checkbox" checked={filters.series.includes(s)} onChange={() => toggleArr("series", s)}/>
            <span>{s}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Language">
        {LANGS.map(l => (
          <label key={l} className="check">
            <input type="checkbox" checked={filters.langs.includes(l)} onChange={() => toggleArr("langs", l)}/>
            <span>{l}</span>
          </label>
        ))}
      </FilterGroup>

      <button className="clear-all" onClick={onClear}>✕ Clear all filters</button>
    </aside>
  );
}

/* ============== Toolbar (results + sort) ============== */
function Toolbar({ from, to, total, sort, setSort, view, setView }) {
  return (
    <div className="shelf-toolbar">
      <div className="results">
        Showing <strong>{from}–{to}</strong> of <strong>{total}</strong> results
      </div>
      <div className="controls">
        <div className="view-toggle">
          <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")} aria-label="Grid view">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>
          </button>
          <button className={view === "list" ? "on" : ""} onClick={() => setView("list")} aria-label="List view">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="2" width="14" height="3" rx="1"/><rect x="1" y="6.5" width="14" height="3" rx="1"/><rect x="1" y="11" width="14" height="3" rx="1"/></svg>
          </button>
        </div>
        <select className="sort-select" value={sort} onChange={(e)=>setSort(e.target.value)}>
          <option value="latest">Sort by latest</option>
          <option value="popularity">Most popular</option>
          <option value="title-az">Title A–Z</option>
          <option value="title-za">Title Z–A</option>
          <option value="age-low">Age: low to high</option>
          <option value="age-high">Age: high to low</option>
        </select>
      </div>
    </div>
  );
}

/* ============== Pagination ============== */
function Pagination({ page, setPage, total }) {
  if (total <= 1) return null;
  const pages = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - page) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }
  return (
    <div className="pagination">
      <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹ Prev</button>
      {pages.map((p, i) => p === "…"
        ? <span className="ellipsis" key={"e"+i}>…</span>
        : <button key={"p"+p} className={p === page ? "on" : ""} onClick={() => setPage(p)}>{p}</button>
      )}
      <button onClick={() => setPage(p => Math.min(total, p + 1))} disabled={page === total}>Next ›</button>
    </div>
  );
}

/* ============== Active chips strip ============== */
function ActiveChips({ filters, setFilters, query, setQuery }) {
  const labelFor = (key, v) => {
    if (key === "cats") return CATS.find(c => c.id === v)?.name;
    if (key === "ages") return SHELF_AGES.find(a => a.id === v)?.label;
    if (key === "formats") return FORMATS.find(f => f.id === v)?.label;
    return v;
  };
  const chips = [];
  ["cats","ages","formats","series","langs"].forEach(k => {
    filters[k].forEach(v => chips.push({ k, v, l: labelFor(k, v) }));
  });
  if (query) chips.push({ k: "_query", v: query, l: `“${query}”` });
  if (chips.length === 0) return null;
  return (
    <div className="active-chips">
      {chips.map((c, i) => (
        <span key={i} className="active-chip">
          {c.l}
          <button onClick={() => {
            if (c.k === "_query") return setQuery("");
            setFilters(f => ({ ...f, [c.k]: f[c.k].filter(x => x !== c.v) }));
          }}>✕</button>
        </span>
      ))}
    </div>
  );
}

/* ============== Subcategory band ============== */
function SubcatBand({ topPick, sub, setSub }) {
  const cat = CATS.find(c => c.id === topPick);
  if (!cat || !cat.sub) return null;
  return (
    <div className="subcat-band">
      <span className="label">In {cat.name}:</span>
      <button className={"chip" + (sub === "all" ? " on" : "")} onClick={() => setSub("all")}>All</button>
      {cat.sub.map(s => (
        <button key={s} className={"chip" + (sub === s ? " on" : "")} onClick={() => setSub(s)}>{s}</button>
      ))}
    </div>
  );
}

/* ============== APP ============== */
const PER_PAGE = 12;

function App() {
  const [query, setQuery] = useState("");
  const [topPick, setTopPick] = useState("all");
  const [sub, setSub] = useState("all");
  const [openMega, setOpenMega] = useState(false);
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);
  const [activeBook, setActiveBook] = useState(null);

  const [filters, setFilters] = useState({
    cats: [], ages: [], formats: [], series: [], langs: [],
  });

  // top-bar links to filter
  useEffect(() => {
    if (topPick === "all") return;
    if (topPick === "bestseller") return;
    if (CATS.find(c => c.id === topPick)) {
      setFilters(f => ({ ...f, cats: [topPick] }));
    }
    setSub("all");
    setPage(1);
  }, [topPick]);

  const counts = useMemo(() => {
    const cat = {}, age = {}, format = {};
    SHELF_BOOKS.forEach(b => {
      cat[b.cat] = (cat[b.cat] || 0) + 1;
      age[b.age] = (age[b.age] || 0) + 1;
      format[b.format] = (format[b.format] || 0) + 1;
    });
    return { cat, age, format };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = SHELF_BOOKS.filter(b => {
      if (filters.cats.length && !filters.cats.includes(b.cat)) return false;
      if (filters.ages.length && !filters.ages.includes(b.age)) return false;
      if (filters.formats.length && !filters.formats.includes(b.format)) return false;
      if (filters.series.length && !filters.series.includes(b.series)) return false;
      if (filters.langs.length && !filters.langs.some(l => (b.lang || "").includes(l))) return false;
      if (topPick === "bestseller" && b.ribbon !== "Bestseller") return false;
      if (q && !(b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.series.toLowerCase().includes(q))) return false;
      return true;
    });
    if (sort === "title-az") list.sort((a,b) => a.title.localeCompare(b.title));
    if (sort === "title-za") list.sort((a,b) => b.title.localeCompare(a.title));
    if (sort === "age-low")  list.sort((a,b) => parseInt(a.age) - parseInt(b.age));
    if (sort === "age-high") list.sort((a,b) => parseInt(b.age) - parseInt(a.age));
    if (sort === "popularity") list.sort((a,b) => (b.ribbon ? 1 : 0) - (a.ribbon ? 1 : 0));
    return list;
  }, [filters, query, sort, topPick]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  useEffect(() => { if (page > totalPages) setPage(1); }, [totalPages]);

  const pageBooks = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const from = filtered.length === 0 ? 0 : (page - 1) * PER_PAGE + 1;
  const to = Math.min(filtered.length, page * PER_PAGE);

  const catName = topPick === "all"
    ? "The Big Bookshelf"
    : (topPick === "bestseller" ? "Best Sellers" : (CATS.find(c => c.id === topPick)?.name || "All books"));

  const onNavClick = (tab) => {
    if (tab === "Home") window.location.href = "index.html";
    else if (tab === "Books") window.scrollTo({ top: 200, behavior: "smooth" });
  };

  return (
    <>
      <BgDoodles/>
      <Nav query={query} setQuery={setQuery} onNavClick={onNavClick} activeTab="Books"/>
      <ShelfMegaBar topPick={topPick} setTopPick={setTopPick} openMega={openMega} setOpenMega={setOpenMega}/>
      <SubcatBand topPick={topPick} sub={sub} setSub={setSub}/>

      <ShelfHero catName={catName} count={filtered.length}/>

      <div className="shelf-body">
        <Sidebar filters={filters} setFilters={setFilters} counts={counts}
                 onClear={() => { setFilters({cats:[],ages:[],formats:[],series:[],langs:[]}); setQuery(""); setTopPick("all"); }}/>
        <div className="shelf-main">
          <Toolbar from={from} to={to} total={filtered.length} sort={sort} setSort={setSort} view={view} setView={setView}/>
          <ActiveChips filters={filters} setFilters={setFilters} query={query} setQuery={setQuery}/>

          {pageBooks.length === 0 ? (
            <div style={{ padding: 60, textAlign: "center", border: "3px dashed var(--ink)", borderRadius: 22, background: "white" }}>
              <div style={{ fontFamily: "Fredoka", fontSize: 28, marginBottom: 8 }}>No books matching that mix.</div>
              <div style={{ color: "var(--ink-soft)", marginBottom: 20 }}>Try clearing a filter — there are 70+ stories in here, one's bound to fit.</div>
              <button className="btn btn-secondary" onClick={() => { setFilters({cats:[],ages:[],formats:[],series:[],langs:[]}); setQuery(""); }}>
                Reset filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="shelf-grid">
              {pageBooks.map(b => <BookCard key={b.id} book={b} onView={(book) => setActiveBook(book)}/>)}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {pageBooks.map(b => (
                <div key={b.id} onClick={() => setActiveBook(b)}
                     style={{ display: "grid", gridTemplateColumns: "120px 1fr auto", gap: 24, alignItems: "center",
                              padding: 18, background: "white", border: "3px solid var(--ink)", borderRadius: 18,
                              cursor: "pointer", boxShadow: "var(--shadow-1)", transition: "transform 0.15s" }}
                     onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
                     onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                  <div style={{ aspectRatio: "3/4", background: b.cover.bg, borderRadius: "6px 12px 12px 6px",
                                border: "3px solid var(--ink)", padding: 10, color: "white",
                                display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 13, lineHeight: 1.05 }}>{b.title}</div>
                    <div style={{ fontFamily: "Caveat", fontSize: 13 }}>{b.author}</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 18 }}>{b.title}</div>
                    <div style={{ color: "var(--ink-soft)", fontSize: 14, marginBottom: 6 }}>by {b.author} · {b.series}</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 11, padding: "3px 10px", border: "2px solid var(--ink)", borderRadius: 999, fontFamily: "Fredoka", background: "var(--sun)" }}>{b.age} yrs</span>
                      <span style={{ fontSize: 11, padding: "3px 10px", border: "2px solid var(--ink)", borderRadius: 999, fontFamily: "Fredoka", background: "white" }}>{b.format}</span>
                      <span style={{ fontSize: 11, padding: "3px 10px", border: "2px solid var(--ink)", borderRadius: 999, fontFamily: "Fredoka", background: "white" }}>{b.pages} pages</span>
                    </div>
                  </div>
                  <button className="btn btn-primary" style={{ padding: "10px 18px", fontSize: 14 }}>View Book →</button>
                </div>
              ))}
            </div>
          )}

          <Pagination page={page} setPage={setPage} total={totalPages}/>
        </div>
      </div>

      <Footer/>
      {activeBook && <BookModal book={activeBook} onClose={() => setActiveBook(null)}/>}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);
