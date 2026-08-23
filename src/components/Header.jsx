import React, { useState, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { BrandMark, MenuIcon } from "./Icons.jsx";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/categories", label: "Categories" },
  { to: "/contact", label: "Contact" },
];

export const Header = React.memo(function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const toggleOpen = useCallback(() => setOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <header className="site-header">
      <nav className="nav">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="/zoomed_logo.png" alt="Gramvigo" className="brand-logo" />
          Gramvigo
        </Link>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={toggleOpen}
          type="button"
        >
          <MenuIcon />
        </button>
        <ul className={`nav-links${open ? " open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/#download" className="nav-cta" onClick={closeMenu}>
              Get the app
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
});
