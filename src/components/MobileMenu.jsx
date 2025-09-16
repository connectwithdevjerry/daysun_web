import React, { useState } from "react";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger button */}
      <button
        className="btn btn-link d-lg-none"
        onClick={() => setIsOpen(true)}
      ></button>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <span className="close-btn" onClick={() => setIsOpen(false)}>
          ×
        </span>

        <div className="menu-section ">
          <a href="#">News</a>
          <a href="#">Community</a>
          <a href="#">Feature</a>
          <a href="#">Lifestyle</a>
          <a href="#">Culture</a>
          <a href="#">Business</a>
          <a href="#">Nostalgia</a>
        </div>

        <div className="menu-section">
          <a href="#">📩 Newsletters</a>
          <a href="#">📅 Events</a>
          <a href="#">🎙 Listen</a>
          <a href="#">▶ Watch</a>
          <a href="#">🔍 Search</a>
        </div>
      </div>
    </>
  );
}
