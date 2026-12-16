import Link from "next/link";
import SitterMarketplace from "./sitter-marketplace";

const steps = [
  {
    number: "1",
    title: "Find & meet",
    description:
      "Search by area, chat with the sitter, and do a free meet-and-greet before booking.",
  },
  {
    number: "2",
    title: "Book & pay",
    description:
      "Pick your dates and pay via bKash. Money reaches the sitter only after pickup.",
  },
  {
    number: "3",
    title: "Relax & watch",
    description:
      "Get daily photos, videos and feeding updates. Pick up a happy cat and leave a review.",
  },
];

const packages = [
  {
    name: "Basic",
    price: "400",
    features: ["Food + litter from owner", "Daily photo update", "Indoor stay"],
  },
  {
    name: "Standard",
    price: "550",
    popular: true,
    features: ["Litter included", "Daily photo + video", "Feeding updates"],
  },
  {
    name: "Premium",
    price: "700",
    features: ["Food + litter included", "Video call with your cat", "Medicine giving"],
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Biral Bari home">
            <span className="brand-icon" aria-hidden="true">🐱</span>
            <span>Biral <em>Bari</em></span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#sitters">Find a Sitter</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#packages">Packages</a>
            <a href="#become-a-sitter">Become a Sitter</a>
          </nav>
          <div className="header-actions">
            <a className="sign-in-link" href="/login">Sign in</a>
            <a className="sign-in-link" href="/register">Register</a>
            <a className="button button-orange button-header" href="#find-sitter">Book Now</a>
          </div>
        </div>
      </header>

      <main>
        <SitterMarketplace />

        <section className="section section-mint" id="how-it-works">
          <div className="section-inner">
            <div className="section-heading">
              <h2>How BiralBari works</h2>
              <p>Three simple steps, zero tension while you travel.</p>
            </div>
            <div className="steps-grid">
              {steps.map((step) => (
                <article className="step-card" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-cream" id="packages">
          <div className="section-inner">
            <div className="section-heading">
              <h2>Simple per-day packages</h2>
              <p>No hidden charges. Platform service fee shown before you pay.</p>
            </div>
            <div className="packages-grid">
              {packages.map((item) => (
                <article
                  className={`package-card${item.popular ? " package-popular" : ""}`}
                  key={item.name}
                >
                  {item.popular && <span className="popular-badge">Popular</span>}
                  <h3>{item.name}</h3>
                  <p className="package-price">
                    <strong>৳{item.price}</strong>
                    <span>/ day</span>
                  </p>
                  <ul>
                    {item.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <a
                    className={`button package-button${item.popular ? " package-button-orange" : ""}`}
                    href="#find-sitter"
                  >
                    Choose {item.name}
                  </a>
                </article>
              ))}
            </div>

            <aside className="sitter-cta" id="become-a-sitter">
              <div>
                <h2>Love cats? Earn from home 🏠</h2>
                <p>
                  Host cats while their owners travel. Set your own price and dates —
                  earn up to ৳15,000/month as a part-time sitter.
                </p>
              </div>
              <a className="button button-orange" href="mailto:hello@biralbari.com?subject=Become%20a%20Biral%20Bari%20sitter">
                Become a Sitter
              </a>
            </aside>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <a className="footer-brand" href="#">BiralBari 🐱</a>
            <p>Cat boarding in Dhaka — Uttara · Mirpur · Dhanmondi · Banani · Bashundhara</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="#sitters">Find a Sitter</a>
            <a href="#packages">Packages</a>
            <a href="#become-a-sitter">Become a Sitter</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
