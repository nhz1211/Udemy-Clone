import React from "react";
import heroImg from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Learn the skills to reach your goals</h1>
        <p>Find the right instructor for you — from industry experts to top universities.</p>
        <div className="hero-search">
          <input placeholder="What do you want to learn?" />
          <button className="btn primary">Search</button>
        </div>
        <div className="hero-promo">
          <strong>New</strong> — 10,000+ free courses
        </div>
      </div>
      <div className="hero-right">
        <img src={heroImg} alt="hero" />
      </div>
    </section>
  );
}
