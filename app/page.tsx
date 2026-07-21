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
const services = [
  {
    name: "Patios and paving",
    desc: "Indian sandstone, porcelain and riven slate patios laid level, with the falls set to run water off and clean cuts around drains and edges.",
  },
  {
    name: "Block paving and driveways",
    desc: "Block-paved paths and driveways set out with a contrasting border course, edges restrained and the surface left even underfoot.",
  },
  {
    name: "Garden levelling and turf",
    desc: "Sloping or tired gardens levelled off and finished with fresh turf, so the lawn sits flat and the family can use the whole space.",
  },
  {
    name: "Sleeper walls and raised beds",
    desc: "Timber sleeper retaining walls, steps and raised planting beds built to hold a bank and split a garden into usable levels.",
  },
  {
    name: "Fencing",
    desc: "Close-board and panel fencing put up straight along boundaries and drives, posts set firm and the line kept true over uneven ground.",
  },
  {
    name: "Feature and dry-stone walling",
    desc: "Stone-faced seating walls and planters that frame a patio and tie the hard landscaping together, built square to the levels around them.",
  },
];

// HERO is 04 (wide finished grey porcelain patio with raised bed, steps and a
// garden room behind - the whole-garden transformation the reviews describe).
// Gallery is the remaining 9 finished shots. All 10 photos vision-verified as
// finished, high-quality projects, so the Recent-work gate is KEPT.
const gallery = [
  { src: "/assets/images/03-places.webp", cap: "Sandstone patio and new lawn, Swansea" },
  { src: "/assets/images/09-places.webp", cap: "Levelled porcelain patio with stone walling, Swansea" },
  { src: "/assets/images/01-places.webp", cap: "Block-paved path with charcoal border, Swansea" },
  { src: "/assets/images/02-places.webp", cap: "Riven slate patio, Swansea" },
  { src: "/assets/images/06-places.webp", cap: "Sleeper retaining wall and raised bed, Swansea" },
  { src: "/assets/images/07-places.webp", cap: "Sleeper-edged path and steps, Swansea" },
  { src: "/assets/images/05-places.webp", cap: "Slate patio laid to falls, Swansea" },
  { src: "/assets/images/08-places.webp", cap: "Levelled lawn and paved path, Swansea" },
  { src: "/assets/images/10-places.webp", cap: "Close-board fencing along a drive, Swansea" },
];

const stats = [
  { num: "4.9", label: "Google rating" },
  { num: "123", label: "Google reviews" },
  { num: "6 days", label: "Monday to Saturday" },
];

const districts = [
  "Gorseinon", "Penllergaer", "Pontarddulais", "Gowerton", "Penclawdd", "Llanelli",
  "Bynea", "Killay", "Sketty", "Mumbles", "Morriston", "Clydach",
];

const marquee = [
  "4.9 on Google", "123 local reviews", "Loughor, Swansea SA4", "Levels and falls run true",
  "The original quote held", "Monday to Saturday",
];

const reviews = [
  {
    text: `Russell and his team have been absolutely brilliant from start to finish. We had a rough idea of what we wanted, but Russell provided incredible ideas that not only made our vision better, but also maximised the space around the side of our house. The attention to detail is fantastic. All levels and falls are perfect, and the cuts around the drains are incredibly precise.`,
    by: "Google review",
  },
  {
    text: `We are thrilled with the outcome which has resulted in the transformation of our patio. His eye for detail and perfection was noted throughout the project, not taking short-cuts and taking his time to ensure a high standard of work. He managed the budget well and stuck to the original quote, only charging for the additional job which we added.`,
    by: "Google review",
  },
  {
    text: `Great family firm, Russell, David and all the workforce were brilliant throughout, really happy with the finish. Polite, clean and tidy throughout the works. They had to fight the great Welsh weather over the past couple of months. Nothing was too much trouble. Thanks for the new patio.`,
    by: "Google review",
  },
  {
    text: `I had my garden levelled off and porcelain slabs laid with sleeper steps made into a bank leading up to the top grass and sleeper beds. Great transformation, all work done to a very high standard. Russell kept me informed with what was going on daily.`,
    by: "Google review",
  },
];

const process = [
  { n: "01", title: "A visit and a plan", body: "Russell comes out, looks at the garden and talks through what you are after, often suggesting ideas to get more out of the space, then gives you a price." },
  { n: "02", title: "Levels and falls set out", body: "Before anything is laid, the levels and falls are set out so water runs off the patio and the finished surface sits true to the house and garden." },
  { n: "03", title: "Built and laid", body: "Paving, walls, steps and turf go in to the plan, with the cuts around drains and edges kept precise and the budget held to the original quote." },
  { n: "04", title: "Finished and left clean", body: "The garden is finished to a high standard and the site left clean and tidy, with you kept informed along the way." },
];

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
            <img src="/assets/images/04-places.webp" alt="Finished porcelain patio, raised bed and steps by Price Landscaping, Swansea" loading="eager" />
          </div>
          <div className="hero-scrim" />
          <div className="container hero-inner">
            <p className="eyebrow">Landscaper, Loughor and Swansea SA4</p>
            <h1>Garden landscaping, patios and driveways across Loughor and Swansea, with the levels run true.</h1>
            <p className="hero-sub">
              Price Landscaping transforms gardens across Swansea, laying patios, driveways, sleeper walls and turf with the levels and falls set out true and the original quote held.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#quote">Get a quote</a>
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
            <p className="eyebrow" data-reveal>What Price Landscaping is known for</p>
            <div className="difference-item" data-reveal>
              <h3>Levels, falls and drain cuts <span className="accent-text">run true</span>.</h3>
              <p>The part that goes wrong elsewhere is the part the team gets right: surfaces set out so water runs off, slabs sitting flat, and the cuts around drains and edges kept precise across the whole garden.</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>Ideas that get more out of the space.</h3>
              <p>You can come with a rough idea and leave with a better one. Plans are adapted as the work goes on, and the side returns and awkward corners are worked into usable garden rather than left over.</p>
            </div>
            <div className="difference-item" data-reveal>
              <h3>The quote held, the site kept clean.</h3>
              <p>The original price is stuck to, with extra charged only for work you add along the way, and the garden is left clean and tidy with you kept informed day to day.</p>
            </div>
            <div className="stats-band" data-reveal>
              {stats.map((s) => (
                <div className="stat" key={s.label}>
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
            <h2 data-reveal>What we take on</h2>
            <p className="section-intro" data-reveal>Hard and soft landscaping across Swansea, from a single patio to a full garden transformation.</p>
            <div style={{ marginTop: "1.5rem" }}>
              {services.map((s) => (
                <div className="service-row" key={s.name} data-reveal>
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
            <h2 data-reveal>Recent gardens around Swansea</h2>
            <p className="section-intro" data-reveal>A selection of finished patios, paving, walls and turf from gardens across the SA4 area and wider Swansea.</p>
            <div className="gallery-masonry" style={{ marginTop: "1.5rem" }}>
              {gallery.map((g) => (
                <figure className="gallery-item" key={g.src}>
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
            <h2 data-reveal>What Swansea homeowners say</h2>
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
            <p className="eyebrow" data-reveal>How a job works</p>
            <div className="process-grid">
              {process.map((p) => (
                <div className="process-step" key={p.n} data-reveal>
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
            <h2 data-reveal>Where we work</h2>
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
                <p>Based in Loughor in the SA4 area, Price Landscaping covers Swansea and the surrounding towns and villages, from Gorseinon and Gowerton across to Killay, Sketty and out towards Llanelli.</p>
                <ul className="areas-districts">
                  {districts.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="hours">Monday to Friday, 7am to 5pm, and Saturday mornings.</p>
              </div>
            </div>
          </div>
        </section>

        {/* QUOTE - two column, dark ink */}
        <section className="section quote" data-section-id="quote" id="quote">
          <div className="container">
            <div className="quote-grid">
              <div className="quote-aside" data-reveal>
                <p className="eyebrow">Get in touch</p>
                <h2>Get a quote for your garden</h2>
                <p className="quote-lead">
                  Tell us about the garden - the patio, drive or transformation you have in mind and roughly when - and Russell will come back to you with a price. Photos of the space help if you have them.
                </p>
                <dl className="quote-details">
                  <div><dt>Call</dt><dd><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></dd></div>
                  <div><dt>Based</dt><dd>Loughor, Swansea SA4</dd></div>
                  <div><dt>Hours</dt><dd>Mon to Fri 7am to 5pm, Sat mornings</dd></div>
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
              <h4>Areas</h4>
              <ul className="footer-links">
                <li>Gorseinon</li>
                <li>Gowerton</li>
                <li>Penllergaer</li>
                <li>Killay</li>
                <li>Sketty</li>
                <li>Llanelli</li>
              </ul>
              <h4 style={{ marginTop: "1.25rem" }}>Hours</h4>
              <p style={{ margin: 0 }}>Mon to Fri 7am to 5pm, Sat mornings</p>
            </div>
            <div>
              <h4>Site</h4>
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
        <a className="btn btn-primary" href="#quote">Get a quote</a>
      </div>

      <SiteEnhancements />
    </>
  );
}
