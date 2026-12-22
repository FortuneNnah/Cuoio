import { useEffect, useRef, useState } from "react";
import { COLLECTIONS, CRAFT, HERO_IMG, TICKER } from "./data/catalogue";
import "./App.css";

/* ---------- Hooks ---------- */

// Fades every [data-reveal] element in the first time it scrolls into view.
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const pad = (n) => String(n).padStart(2, "0");
const total = COLLECTIONS.reduce((n, c) => n + c.variants.length, 0);

/* ---------- Page ---------- */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cid, setCid] = useState(COLLECTIONS[0].id);
  const [vi, setVi] = useState(0);
  const [interest, setInterest] = useState("General enquiry");
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const heroRef = useRef(null);

  useReveal();

  // Navbar state, plus a small scroll parallax on the hero (skipped for reduced motion)
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!calm && heroRef.current) heroRef.current.style.setProperty("--sy", Math.min(window.scrollY, 900));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ci = COLLECTIONS.findIndex((c) => c.id === cid);
  const col = COLLECTIONS[ci];
  const v = col.variants[vi];
  const n = col.variants.length;
  const pick = (id) => { setCid(id); setVi(0); };
  const step = (d) => setVi((vi + d + n) % n);

  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er = {};
    if (String(f.get("name")).trim().length < 2) er.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email")))) er.email = "Enter a valid email address.";
    setErrors(er);
    if (!Object.keys(er).length) setSent(true); // demo: connect this to your email service or backend
  };

  return (
    <>
      {/* ---- Navbar ---- */}
      <header className={`nav ${scrolled || menu ? "nav--solid" : ""}`}>
        <a className="nav__brand" href="#top" onClick={() => setMenu(false)}>CUOIO</a>
        <nav className={`nav__links ${menu ? "is-open" : ""}`} aria-label="Primary">
          {[["#catalogue", "Catalogue"], ["#craft", "Craft"], ["#contact", "Contact"]].map(([h, l], i) => (
            <a key={h} href={h} style={{ "--i": i }} onClick={() => setMenu(false)}>{l}</a>
          ))}
        </nav>
        <div className="nav__right">
          <a className="nav__cta" href="#contact" onClick={() => setMenu(false)}>Enquire</a>
          <button className={`burger ${menu ? "is-open" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><i /><i /></button>
        </div>
      </header>

      <main id="top">
        {/* ---- Hero: oversized wordmark with the boot standing in front of it ---- */}
        <section className="hero" ref={heroRef}>
          <h1 className="sr">Cuoio</h1>
          <svg className="hero__word" viewBox="0 0 1000 200" aria-hidden="true">
            <text x="0" y="197" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="270">CUOIO</text>
          </svg>
          <div className="hero__stage">
            <img className="hero__boot" src={HERO_IMG} width="1200" height="1200" alt="A pair of cognac leather Chelsea boots, one standing and one resting on its side" />
          </div>
          <div className="hero__copy">
            <p className="hero__tag">Boots made<br />to be lived in.</p>
            <p className="hero__sub">Full-grain leather, hand-finished, built to be resoled and worn for years.</p>
            <a className="btn" href="#catalogue"><span>View the catalogue</span></a>
          </div>
          <p className="hero__meta"><span>Catalogue 2026</span>{total} pieces · {COLLECTIONS.length} collections</p>
        </section>

        {/* ---- Ticker ---- */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((k) => <div className="ticker__set" key={k}>{TICKER.map((t) => <span key={t + k}>{t}</span>)}</div>)}
          </div>
        </div>

        {/* ---- Catalogue ---- */}
        <section className="catalogue" id="catalogue">
          <div className="head" data-reveal>
            <p className="eyebrow">The catalogue</p>
            <h2>Pick a collection.<br />Choose your variant.</h2>
          </div>

          <div className="tabs" role="tablist" aria-label="Collections" style={{ "--i": ci, "--n": COLLECTIONS.length }} data-reveal>
            {COLLECTIONS.map((c) => (
              <button key={c.id} role="tab" aria-selected={c.id === cid} className={c.id === cid ? "is-on" : ""} onClick={() => pick(c.id)}>
                {c.name}<small>{pad(c.variants.length)}</small>
              </button>
            ))}
            <i className="tabs__bar" />
          </div>

          <div className="stage" key={col.id}>
            <div className="stage__img">
              {col.variants.map((x, i) => (
                <img key={x.code} className={i === vi ? "is-on" : ""} src={x.img} alt={i === vi ? `${x.name} ${col.name} boots` : ""} loading="lazy" style={{ objectPosition: x.pos }} />
              ))}
              <span className="stage__count">{pad(vi + 1)} / {pad(n)}</span>
              <span className="stage__code">{v.code}</span>
              <div className="stage__arrows">
                <button onClick={() => step(-1)} aria-label="Previous variant"><svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" /></svg></button>
                <button onClick={() => step(1)} aria-label="Next variant"><svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" /></svg></button>
              </div>
            </div>

            <div className="stage__info">
              <p className="stage__tag">{col.tagline}</p>
              <h3>{col.name}</h3>
              <p className="stage__desc">{col.desc}</p>
              <dl className="specs">
                {col.specs.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}
              </dl>

              <p className="stage__label">Variants</p>
              <ul className="variants">
                {col.variants.map((x, i) => (
                  <li key={x.code}>
                    <button className={i === vi ? "is-on" : ""} onClick={() => setVi(i)} aria-pressed={i === vi}>
                      <i style={{ background: x.color }} />
                      <span>{x.name}<small>{x.note}</small></span>
                      <em>{x.code}</em>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="stage__actions">
                <a className="btn btn--dark" href="#contact" onClick={() => setInterest(`${col.name} · ${v.name} (${v.code})`)}><span>Enquire about {v.name}</span></a>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Craft ---- */}
        <section className="craft" id="craft">
          <div className="head head--light" data-reveal>
            <p className="eyebrow">The craft</p>
            <h2>From hide to heel.</h2>
          </div>
          <ol className="craft__steps" data-reveal>
            {CRAFT.map(([t, d], i) => (
              <li key={t}>
                <span>{pad(i + 1)}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---- Statement ---- */}
        <section className="statement">
          <p data-reveal>A good boot should get better the longer you wear it.</p>
        </section>

        {/* ---- Enquiry ---- */}
        <section className="contact" id="contact">
          <div className="contact__copy" data-reveal>
            <p className="eyebrow">Enquire</p>
            <h2>Find your pair.</h2>
            <p>Tell us which variant you like and we'll reply with sizing, availability and delivery.</p>
          </div>
          {sent ? (
            <div className="contact__done" data-reveal>
              <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" pathLength="1" /><path d="M19 33l9 9 17-19" pathLength="1" /></svg>
              <h3>Thank you.</h3>
              <p>We've got your enquiry about <strong>{interest}</strong> and will reply by email soon.</p>
            </div>
          ) : (
            <form className="form" onSubmit={send} noValidate data-reveal style={{ transitionDelay: "120ms" }}>
              <div className={`field ${errors.name ? "has-error" : ""}`}>
                <label htmlFor="c-name">Name</label>
                <input id="c-name" name="name" autoComplete="name" />
                {errors.name && <p role="alert">{errors.name}</p>}
              </div>
              <div className={`field ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="c-email">Email</label>
                <input id="c-email" name="email" type="email" autoComplete="email" />
                {errors.email && <p role="alert">{errors.email}</p>}
              </div>
              <div className="field">
                <label htmlFor="c-pair">Interested in</label>
                <select id="c-pair" name="pair" value={interest} onChange={(e) => setInterest(e.target.value)}>
                  <option>General enquiry</option>
                  {COLLECTIONS.map((c) => (
                    <optgroup key={c.id} label={c.name}>
                      {c.variants.map((x) => { const val = `${c.name} · ${x.name} (${x.code})`; return <option key={x.code} value={val}>{x.name} ({x.code})</option>; })}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="c-msg">Message <small>Optional</small></label>
                <textarea id="c-msg" name="message" rows="3" placeholder="Your size, or any question" />
              </div>
              <button className="btn btn--dark" type="submit"><span>Send enquiry</span></button>
            </form>
          )}
        </section>
      </main>

      <footer className="footer">
        <p className="footer__word" aria-hidden="true">CUOIO</p>
        <div className="footer__row">
          <span>&copy; 2026 Cuoio</span>
          <a href="#catalogue">Catalogue</a><a href="#craft">Craft</a><a href="#contact">Contact</a>
        </div>
      </footer>
    </>
  );
}