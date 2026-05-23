import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  /* ============================= */
  /* HANDLE SCROLL EFFECT */
  /* ============================= */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ============================= */
  /* CLOSE MENU ON ROUTE CHANGE */
  /* ============================= */
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  /* ============================= */
  /* LOCK BODY SCROLL WHEN OPEN */
  /* ============================= */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* ============================= */
  /* SAFE ACTIVE ROUTE MATCH */
  /* ============================= */
  const isActive = useCallback(
    (path) => {
      if (path === "/") {
        return location.pathname === "/";
      }
      return location.pathname.startsWith(path);
    },
    [location.pathname]
  );

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact Us" },
    { path: "/gallery", label: "Gallery" }
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          {/* ================= LOGO ================= */}
          <div className="navbar-brand">
            <Link to="/" className="navbar-logo">
              <span className="logo-main">RadheDispoWorld</span>
              <span className="logo-tagline">PREMIUM PAPER CUPS</span>
            </Link>
          </div>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="navbar-desktop" aria-label="Main Navigation">
            <div className="nav-links">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <a
              href="https://wa.me/918980005230"
              className="nav-cta"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              Chat with Us
            </a>
          </nav>

          {/* ================= MOBILE TOGGLE ================= */}
          <button
            className={`mobile-menu-btn ${isOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isOpen}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>

        {/* ================= MOBILE NAV ================= */}
        <nav
          className={`navbar-mobile ${isOpen ? "open" : ""}`}
          aria-label="Mobile Navigation"
        >
          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`mobile-nav-link ${
                  isActive(link.path) ? "active" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <a
              href="https://wa.me/918980005230"
              className="mobile-nav-cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
            >
              Chat with Us
            </a>
          </div>
        </nav>
      </header>

      {/* ================= OVERLAY ================= */}
      {isOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Navbar;
