import { NavLink } from "react-router-dom";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  // Single source of truth for nav items
  const navItems = [
    { label: "Home", path: "/" },
    { label: "News", path: "/news" },
    { label: "Community", path: "/community" },
    { label: "Feature", path: "/features" },
    { label: "Lifestyle", path: "/lifestyle" },
    { label: "Culture", path: "/culture" },
    { label: "Business", path: "/business" },
    { label: "Vista", path: "/Vista" },
  ];

  return (
    <div className="site-nav position-relative">
      <div className="container d-flex justify-content-between py-2x align-items-center">
        {/* Left side: Logo + Hamburger */}
        <div className="d-flex align-items-center ">
          {/* Hamburger (only small screens) */}
          <i
            className="fa-solid fa-bars menu-clr me-3"
            role="button"
            onClick={() => {
              if (window.innerWidth < 992) {
                setIsOpen(!isOpen); // Only toggle on small screens
              }
            }}
          ></i>

          {/* Logo */}
          <img
            src="images/daysun-logo.jpg"
            className="brandg daysun-logo"
            alt="Daysun Logo"
          />
        </div>

        {/* Desktop Navigation */}
        <ul className="nav d-none d-md-flex changed-nav">
          {navItems.map((item, idx) => (
            <li key={idx} className="nav-item">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right side: Watch Live */}
        <div className="top-strip mt-2">
          <Link
            to="/watchlive"
            className="btnp btn-dangerp watch-live d-none d-lg-block"
          >
            Watch Live
          </Link>

          {/* Mobile red play button */}
          <Link
            to="/watchlive"
            className="play-btn-red d-lg-none"
            aria-hidden="true"
          ></Link>
        </div>
      </div>

      {/* Mobile Dropdown (Yellow) */}
      <div
        className={`mobile-dropdown w-50 text-start ps-5 ${
          isOpen ? "open" : ""
        }`}
      >
        <div className="lang-box border d-flex justify-content-between border-1">
          <span>
            <i className="fas fa-globe"></i> English{" "}
          </span>
          <span>
            <i className="fas fa-chevron-down"></i>
          </span>
        </div>

        {navItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.path}
            className="d-block text-dark text-decoration-none my-2"
            onClick={() => setIsOpen(false)} // close menu on click
          >
            {item.label}
          </NavLink>
        ))}

        <hr />

        <a href="#" className="text-muted">
          <i className="fas fa-envelope me-2"></i> Newsletters
        </a>
        <a href="#" className="text-muted">
          <i className="fas fa-calendar me-2"></i> Events
        </a>
        <a href="#" className="text-muted">
          <i className="fas fa-microphone me-2"></i> Listen
        </a>
        <a href="#" className="text-muted">
          <i className="fas fa-play-circle me-2"></i> Watch
        </a>
        <a href="#" className="text-muted">
          <i className="fas fa-search me-2"></i> Search
        </a>
      </div>
    </div>
  );
}
