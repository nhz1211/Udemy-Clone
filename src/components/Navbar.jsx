import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="logo">Udemy</div>
        <nav className="nav-links">
          <a href="#">Categories</a>
          <a href="#">Udemy Business</a>
          <a href="#">Teach</a>
        </nav>
      </div>

      <div className="nav-center">
        <input placeholder="Search for anything" />
      </div>

      <div className="nav-right">
        <button className="btn ghost">Log in</button>
        <button className="btn primary">Sign up</button>
      </div>
    </header>
  );
}
