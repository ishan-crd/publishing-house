/* eslint-disable */
const { useState, useMemo, useEffect, useRef } = React;
const { CATEGORIES, AGES, BOOKS, FEATURED, VALUES } = window.GW_DATA;

function App() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [activeAge, setActiveAge] = useState("all");
  const [activeBook, setActiveBook] = useState(null);
  const [activeTab, setActiveTab] = useState("Home");
  const booksRef = useRef(null);
  const catRef = useRef(null);
  const clubRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter(b => {
      if (activeCat !== "all" && b.cat !== activeCat) return false;
      if (activeAge !== "all" && b.age !== activeAge) return false;
      if (q && !(b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.series.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [query, activeCat, activeAge]);

  const handleNav = (tab) => {
    setActiveTab(tab);
    if (tab === "Home") window.scrollTo({ top: 0, behavior: "smooth" });
    if (tab === "Books") booksRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (tab === "Categories") catRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (tab === "About") clubRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (tab === "Authors") booksRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openBookById = (id) => {
    const b = BOOKS.find(x => x.id === id);
    if (b) setActiveBook(b);
  };

  return (
    <>
      <BgDoodles/>
      <Nav query={query} setQuery={setQuery} onNavClick={handleNav} activeTab={activeTab}/>

      <Hero
        onBrowse={() => { window.location.href = "bookshelf.html"; }}
        onJoin={() => clubRef.current?.scrollIntoView({ behavior: "smooth" })}
      />

      {/* Featured */}
      <Featured items={FEATURED} onView={openBookById}/>

      {/* Category cards */}
      <section className="section" ref={catRef}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Pick your aisle</div>
            <h2>Browse by category</h2>
          </div>
          <p>Eight cosy little corners of the bookshop — from chunky board books for sticky fingers to chapter-book mysteries for tiny detectives.</p>
        </div>
        <CategoryCards cats={CATEGORIES} onPick={(id) => { setActiveCat(id); booksRef.current?.scrollIntoView({behavior:"smooth"}); }}/>
      </section>

      {/* Books grid + filters */}
      <section className="section alt" ref={booksRef}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Our bookshelf</div>
            <h2>{filtered.length} books to discover</h2>
          </div>
          <div className="age-tabs">
            {AGES.map(a => (
              <button key={a.id}
                      className={"age-tab" + (activeAge === a.id ? " on" : "")}
                      onClick={() => setActiveAge(a.id)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className="cat-pills" style={{ marginBottom: 32 }}>
          <button className={"cat-pill" + (activeCat === "all" ? " active" : "")} onClick={() => setActiveCat("all")}>
            <span className="dot" style={{ background: "var(--paper)" }}/>All books
          </button>
          {CATEGORIES.map(c => (
            <button key={c.id}
                    className={"cat-pill" + (activeCat === c.id ? " active" : "")}
                    onClick={() => setActiveCat(c.id)}>
              <span className="dot" style={{ background: c.color }}/>{c.name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div style={{
            padding: 60, textAlign: "center", border: "3px dashed var(--ink)",
            borderRadius: 22, background: "white"
          }}>
            <div style={{ fontFamily: "Fredoka", fontSize: 28, marginBottom: 8 }}>Hmm, nothing here yet.</div>
            <div style={{ color: "var(--ink-soft)", marginBottom: 20 }}>Try a different age or category — or clear your search.</div>
            <button className="btn btn-secondary" onClick={() => { setQuery(""); setActiveCat("all"); setActiveAge("all"); }}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="books">
            {filtered.map(b => (
              <BookCard key={b.id} book={b} onView={(book) => setActiveBook(book)}/>
            ))}
          </div>
        )}
      </section>

      {/* Why Goodwill */}
      <section className="section">
        <div className="section-head">
          <div>
            <div className="eyebrow">Why grown-ups love us</div>
            <h2>The Goodwill promise</h2>
          </div>
          <p>Every book on our shelf is something we'd happily read to our own kids — twice. Probably three times. (Okay, more.)</p>
        </div>
        <Values items={VALUES}/>
      </section>

      {/* Reading Club */}
      <section className="section" ref={clubRef}>
        <ReadingClub/>
      </section>

      <Footer/>

      {activeBook && <BookModal book={activeBook} onClose={() => setActiveBook(null)}/>}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);
