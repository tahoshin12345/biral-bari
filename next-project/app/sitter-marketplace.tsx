"use client";

import { FormEvent, useState } from "react";

const sitters = [
  {
    initials: "NJ",
    name: "Nusrat Jahan",
    area: "Uttara",
    rating: "4.9",
    reviews: "132",
    detail: "Owns 2 cats · cat-proof balcony",
    tags: ["Litter included", "Daily photos"],
    price: "500",
    badge: "sitter-peach",
  },
  {
    initials: "SA",
    name: "Sharmin Akter",
    area: "Dhanmondi",
    rating: "5.0",
    reviews: "201",
    detail: "Vet assistant · medicine giving OK",
    tags: ["Medicine OK", "Video updates"],
    price: "550",
    badge: "sitter-pink",
  },
  {
    initials: "FI",
    name: "Farhana Islam",
    area: "Bashundhara",
    rating: "4.7",
    reviews: "64",
    detail: "Family home · shy cats welcome",
    tags: ["Food included", "Long stays"],
    price: "600",
    badge: "sitter-yellow",
  },
];

export default function SitterMarketplace() {
  const [area, setArea] = useState("Uttara");
  const [dropOff, setDropOff] = useState("2026-12-20");
  const [pickUp, setPickUp] = useState("2026-12-23");
  const [searchedArea, setSearchedArea] = useState("");

  const visibleSitters = searchedArea
    ? sitters.filter((sitter) => sitter.area === searchedArea)
    : sitters;

  function searchSitters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearchedArea(area);
    document.getElementById("sitters")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <section className="hero-section" id="find-sitter">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>Traveling? Your cat stays in a loving home.</h1>
            <p className="hero-description">
              Verified cat sitters near you in Dhaka. Your cat stays in a real home,
              not a cage — with daily photo and video updates while you travel.
            </p>
            <form className="search-form" onSubmit={searchSitters}>
              <label className="search-field">
                <span>Area</span>
                <select value={area} onChange={(event) => setArea(event.target.value)}>
                  <option>Uttara</option>
                  <option>Dhanmondi</option>
                  <option>Bashundhara</option>
                  <option>Mirpur</option>
                  <option>Banani</option>
                </select>
              </label>
              <label className="search-field">
                <span>Drop-off</span>
                <input
                  type="date"
                  value={dropOff}
                  onChange={(event) => setDropOff(event.target.value)}
                  required
                />
              </label>
              <label className="search-field">
                <span>Pick-up</span>
                <input
                  type="date"
                  min={dropOff}
                  value={pickUp}
                  onChange={(event) => setPickUp(event.target.value)}
                  required
                />
              </label>
              <button className="button button-green search-button" type="submit">
                Search Sitters
              </button>
            </form>
            <ul className="trust-list" aria-label="Service features">
              <li>NID-verified sitters</li>
              <li>Daily updates</li>
              <li>Pay via bKash</li>
              <li>Emergency vet support</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="cat-photo-card">
              <span className="hero-cat" role="img" aria-label="Happy cat">🐱</span>
              <p>Photo slot — a happy guest cat</p>
            </div>
            <div className="update-card">
              <span className="update-icon" aria-hidden="true">📸</span>
              <div>
                <strong>Daily update from Nusrat</strong>
                <p>“Milo ate well and is napping now.”</p>
                <time>Today, 10:30 AM</time>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream" id="sitters">
        <div className="section-inner">
          <div className="section-heading">
            <h2>Verified cat sitters near you</h2>
            <p>
              {searchedArea
                ? `Real homes, real cat lovers in ${searchedArea}. Prices are per day.`
                : "Real homes, real cat lovers. Prices are per day."}
            </p>
          </div>
          {visibleSitters.length > 0 ? (
            <div className="sitters-grid">
              {visibleSitters.map((sitter) => (
                <article className="sitter-card" key={sitter.name}>
                  <span className={`sitter-avatar ${sitter.badge}`}>{sitter.initials}</span>
                  <h3>{sitter.name} <span aria-label="Verified">✓</span></h3>
                  <p className="sitter-location">
                    📍 {sitter.area} <span>·</span> ★ {sitter.rating} ({sitter.reviews} reviews)
                  </p>
                  <p className="sitter-detail">{sitter.detail}</p>
                  <ul className="sitter-tags">
                    {sitter.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <p className="sitter-price"><strong>৳{sitter.price}</strong><span>/ day</span></p>
                  <a className="button button-green sitter-book" href="#find-sitter">
                    Book {sitter.name.split(" ")[0]}
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-sitters">
              <span aria-hidden="true">🐾</span>
              <h3>No sitters in {searchedArea} just yet</h3>
              <p>Try Uttara, Dhanmondi or Bashundhara to see available sitters.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
