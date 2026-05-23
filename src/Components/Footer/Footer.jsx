import React from "react";
import "./Footer.css";
import Logo from "./Logo.png";

const Footer = () => {
  return (
    <footer className="footer-root">
      {/* TOP WAVE DECORATION */}
      <div className="footer-wave">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,40 C120,70 320,0 540,20 760,40 960,80 1140,60 1260,50 1360,30 1440,20 L1440,0 L0,0 Z"
            fill="#f7efe9"
          />
        </svg>
      </div>

      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-col brand">
          <div
            className="footer-logo"
            onClick={() => (window.location.href = "/")}
          >
            <img src={Logo} alt="RadheDispoWorld Logo" />
          </div>
          <p className="brand-text">
            Leading manufacturer of <strong>eco-friendly disposable paper cups</strong>.
            <br />
            Quality you can trust ☕
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* PRODUCTS */}
        <div className="footer-col">
          <h4>Products</h4>
          <ul>
            <li><a href="/products">Paper Cups</a></li>
            <li><a href="/products">Printed Paper Cups</a></li>
            <li><a href="/products">Cup Making Machines</a></li>
            <li><a href="/products">Biodegradable Cups</a></li>
            <li><a href="/products">Custom Logo Printing</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4>Connect</h4>
          <ul className="social-list">
            <li><a href="mailto:radhedispoworld@gmail.com">✉ Email</a></li>
            <li>
              <a
                href="https://www.facebook.com/p/Radhe-Dispoworld-Ahmedabad-100086548599466/"
                target="_blank"
                rel="noreferrer"
              >
                👍 Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/radhe_group_ahmedabad"
                target="_blank"
                rel="noreferrer"
              >
                📷 Instagram
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/918980005230"
                target="_blank"
                rel="noreferrer"
                className="whatsapp"
              >
                💬 WhatsApp
              </a>
            </li>
          </ul>
        </div>

        {/* MAP */}
        <div className="footer-col map">
          <h4>Find Us</h4>
          <div className="map-box">
            <iframe
              title="RadheDispoWorld Location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.964073289074!2d72.8868933153347!3d21.19292798591559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x4e2376226ab352dd!2sRADHE%20PEPAR%20CUP%20(RADHE%20DISPOWORLD)!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            />
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} <strong>RadheDispoWorld</strong>. All rights reserved.
          <br />
          Made with ❤️ by{" "}
          <a
            href="https://riteshgajjar.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            Ritesh Gajjar
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
