import { editLayerContent } from "../editlayer/content";
import { SiteEnhancements } from "@/components/SiteEnhancements";
import { QuoteForm } from "@/components/QuoteForm";

const PHONE = "07771 678044";
const PHONE_TEL = "07771678044";
const GOOGLE_URL = "https://maps.google.com/?cid=7497137418951175093";

// Services derived from the finished work shown across the 10 Google photos
// (sandstone/porcelain/slate patios, block-paved drive, levelled lawn + turf,
// sleeper retaining walls + raised beds, close-board fencing, dry-stone walling)
// and the review evidence (levels and falls run true, drain cuts precise).
// NEVER the Google Places categories (Building & construction, Drain unblocking).
// Single cedar dot marker per row.
const services = editLayerContent.collections["col_services_aea0d991"].items.map((item) => ({
  id: item.id,
  "name": item.fields["name"],
  "desc": item.fields["desc"],
}));

// HERO is 04 (wide finished grey porcelain patio with raised bed, steps and a
// garden room behind - the whole-garden transformation the reviews describe).
// Gallery is the remaining 9 finished shots. All 10 photos vision-verified as
// finished, high-quality projects, so the Recent-work gate is KEPT.
const gallery = editLayerContent.collections["col_gallery_81e5fb49"].items.map((item) => ({
  id: item.id,
  "src": item.fields["src"],
  "cap": item.fields["cap"],
}));

const stats = editLayerContent.collections["col_stats_f56071f0"].items.map((item) => ({
  id: item.id,
  "num": item.fields["num"],
  "label": item.fields["label"],
}));

const districts = editLayerContent.collections["col_districts_06960e68"].items.map((item) => item.fields["value"]);

const marquee = [
  editLayerContent.scalars["99d57bab2328d848"], editLayerContent.scalars["a462774267ff32f4"], editLayerContent.scalars["27e538d834fac86f"], editLayerContent.scalars["fe68c4fb2816754b"],
  editLayerContent.scalars["b00511c7c48ec8f2"], editLayerContent.scalars["02593904bb8e88a0"],
];

const reviews = editLayerContent.collections["col_reviews_83a2699a"].items.map((item) => ({
  id: item.id,
  "text": item.fields["text"],
  "by": item.fields["by"],
}));

const process = editLayerContent.collections["col_process_159c3656"].items.map((item) => ({
  id: item.id,
  "n": item.fields["n"],
  "title": item.fields["title"],
  "body": item.fields["body"],
}));

export default function Page() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="wordmark">Price Landscaping</a>
          <nav className="nav-desktop" aria-label="Primary">
            <a className="nav-link" href="#work">Work</a>
            <a className="nav-link" href="#reviews">Reviews</a>
            <a className="nav-link" href="#areas">Areas</a>
            <a className="btn btn-primary" href="#quote">Get a quote</a>
          </nav>
          <button className="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-mobile">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* Overlay nav + scrim live OUTSIDE <header> at body level (defensive against the
          fixed-element containing-block trap). */}
      <div id="nav-scrim" aria-hidden="true" />
      <nav id="nav-mobile" aria-label="Mobile">
        <button className="nav-close" type="button" aria-label="Close menu"><span aria-hidden="true">&times;</span></button>
        <a href="#work">Work</a>
        <a href="#reviews">Reviews</a>
        <a href="#areas">Areas</a>
        <a href="#quote">Get a quote</a>
      </nav>

      <main id="top">
        {/* HERO */}
        <section className="hero" data-section-id="hero">
          <div className="hero-media">
            <img src={editLayerContent.media["media_app-page-tsx-132-12_9fbc4150"].publishedSrc} alt={editLayerContent.media["media_app-page-tsx-132-12_9fbc4150"].alt} loading="eager" />
          </div>
          <div className="hero-scrim" />
          <div className="container hero-inner">
            <p className="eyebrow">{editLayerContent.scalars["162481bfc72cb454"]}</p>
            <h1>{editLayerContent.scalars["4b12ac26eaff817a"]}</h1>
            <p className="hero-sub">
              {editLayerContent.scalars["45b7b94f8ff691f0"]}</p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#quote">{editLayerContent.scalars["c29db3487cf662eb"]}</a>
              <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`} style={{ color: "#fff", borderColor: "#fff" }}>Call {PHONE}</a>
            </div>
            <p className="hero-proof"><span className="accent-text">4.9</span> on Google · 123 reviews</p>
          </div>
        </section>

        {/* PROOF MARQUEE */}
        <section className="proof-strip" data-section-id="proof-strip" aria-label="Proof points">
          <div className="marquee" aria-hidden="false">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((item, i) => (
                <span className="marquee-item" key={i}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* THE DIFFERENCE (about) - content rows, stats inline */}
        <section className="section difference" data-section-id="the-difference">
          <div className="container">
            <p className="eyebrow" data-reveal>{editLayerContent.scalars["3d4bdf76ce0f7b3d"]}</p>
            <div className="difference-item" data-reveal>
              <h3>Levels, falls and drain cuts <span className="accent-text">run true</span>.</h3>
              <p>{editLayerContent.scalars["b575e36bec82676b"]}</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>{editLayerContent.scalars["361e650ff9072b71"]}</h3>
              <p>{editLayerContent.scalars["f9512b0f5df6d0cd"]}</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>{editLayerContent.scalars["bf13155cb94a901b"]}</h3>
              <p>{editLayerContent.scalars["876b342295ea8453"]}</p>
            </div>
            <div className="stats-band" data-reveal>
              {stats.map((s) => (
                <div className="stat" key={s.id}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section" data-section-id="services">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["7f0b7125989a2d67"]}</h2>
            <p className="section-intro" data-reveal>{editLayerContent.scalars["3206cf09177706a6"]}</p>
            <div style={{ marginTop: "1.5rem" }}>
              {services.map((s) => (
                <div className="service-row" key={s.id} data-reveal>
                  <span className="service-dot" aria-hidden="true" />
                  <div>
                    <div className="service-name">{s.name}</div>
                    <p className="service-desc">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="section" data-section-id="gallery" id="work">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["6cefddf4bebe81af"]}</h2>
            <p className="section-intro" data-reveal>{editLayerContent.scalars["0f265dc319190299"]}</p>
            <div className="gallery-masonry" style={{ marginTop: "1.5rem" }}>
              {gallery.map((g) => (
                <figure className="gallery-item" key={g.id}>
                  <img src={g.src} alt={g.cap} loading="lazy" />
                  <figcaption className="gallery-cap">{g.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="section reviews" data-section-id="reviews" id="reviews">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["a9ea79154bb13255"]}</h2>
            <p className="review-stat" data-reveal><span>4.9</span> Google rating, 123 reviews</p>
            <div className="review-grid">
              {reviews.map((r) => (
                <blockquote className="review-card" key={r.text.slice(0, 16)} data-reveal>
                  <p className="review-quote">{`"${r.text}"`}</p>
                  <p className="review-attr">{r.by}</p>
                </blockquote>
              ))}
            </div>
            <a className="reviews-link" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">Read all reviews on Google</a>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section process" data-section-id="process">
          <div className="container">
            <p className="eyebrow" data-reveal>{editLayerContent.scalars["f8aef8d65e7d1f9f"]}</p>
            <div className="process-grid">
              {process.map((p) => (
                <div className="process-step" key={p.id} data-reveal>
                  <div className="process-num">{p.n}</div>
                  <div>
                    <div className="process-title">{p.title}</div>
                    <p className="process-body">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AREAS + HOURS */}
        <section className="section" data-section-id="areas" id="areas">
          <div className="container">
            <h2 data-reveal>{editLayerContent.scalars["df45c4a0722b4470"]}</h2>
            <div className="areas-grid" style={{ marginTop: "1.5rem" }}>
              <div className="map-embed" data-reveal>
                <iframe
                  src="https://maps.google.com/maps?q=Loughor%20Swansea%20SA4&output=embed&z=12"
                  title="Map showing Loughor, Swansea SA4"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div data-reveal>
                <p>{editLayerContent.scalars["2f57a4341bd7ca5a"]}</p>
                <ul className="areas-districts">
                  {districts.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="hours">{editLayerContent.scalars["2e26644a085e5029"]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* QUOTE - two column, dark ink */}
        <section className="section quote" data-section-id="quote" id="quote">
          <div className="container">
            <div className="quote-grid">
              <div className="quote-aside" data-reveal>
                <p className="eyebrow">{editLayerContent.scalars["cd98a7fbb8e2dd07"]}</p>
                <h2>{editLayerContent.scalars["887fdbb6759c036f"]}</h2>
                <p className="quote-lead">
                  {editLayerContent.scalars["ce20eaf69ad79a9a"]}</p>
                <dl className="quote-details">
                  <div><dt>Call</dt><dd><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></dd></div>
                  <div><dt>Based</dt><dd>{editLayerContent.scalars["2e8c6334c50cf85e"]}</dd></div>
                  <div><dt>Hours</dt><dd>{editLayerContent.scalars["c0f638bcbe1d1dc6"]}</dd></div>
                </dl>
              </div>
              <div className="quote-formwrap" data-reveal>
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">Price Landscaping</div>
              <p style={{ marginTop: "0.5rem", maxWidth: "34ch" }}>Garden landscaping, patios and driveways across Loughor and the wider Swansea area.</p>
              <p style={{ marginTop: "0.5rem" }}><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></p>
            </div>
            <div>
              <h4>{editLayerContent.scalars["69389b96f39ea75f"]}</h4>
              <ul className="footer-links">
                <li>Gorseinon</li>
                <li>Gowerton</li>
                <li>Penllergaer</li>
                <li>Killay</li>
                <li>Sketty</li>
                <li>Llanelli</li>
              </ul>
              <h4 style={{ marginTop: "1.25rem" }}>{editLayerContent.scalars["9447d592bf7a3774"]}</h4>
              <p style={{ margin: 0 }}>Mon to Fri 7am to 5pm, Sat mornings</p>
            </div>
            <div>
              <h4>{editLayerContent.scalars["c61dc877a86b879b"]}</h4>
              <ul className="footer-links">
                <li><a href="#work">Work</a></li>
                <li><a href="#reviews">Reviews</a></li>
                <li><a href="#areas">Areas</a></li>
                <li><a href="#quote">Get a quote</a></li>
                <li><a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">Read our Google reviews</a></li>
              </ul>
            </div>
          </div>
          <p className="footer-credit">
            Website by <a href="https://webfortradesuk.co.uk" target="_blank" rel="noopener noreferrer">WebForTrades</a>
          </p>
        </div>
      </footer>

      <div id="mobile-quote-bar" aria-hidden="true">
        <a className="btn btn-primary" href="#quote">{editLayerContent["a926f1c38eff605e"]}</a>
      </div>

      <SiteEnhancements />
    </>
  );
}
