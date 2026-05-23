import React, { useState, useEffect, useRef, useMemo } from "react";
import "./About.css";
import "./Timeline.css";

import F1 from "./F1.jpg";
import F3 from "./F3.jpg";
import F4 from "./F4.jpg";
import F5 from "./F5.jpg";
import F7 from "./F7.jpg";
import F8 from "./F8.jpg";
import F9 from "./F9.jpg";
import Bhai from "./Bhai.jpg";

/* ============================= */
/* IMAGE TAGS */
/* ============================= */
const imageTags = {
  [F1]: ["machines", "process"],
  [F3]: ["machines", "process"],
  [F4]: ["packing"],
  [F5]: ["team", "process"],
  [F7]: ["machines"],
  [F8]: ["packing"],
  [F9]: ["team", "process"]
};

/* ============================= */
/* TIMELINE DATA */
/* ============================= */
const timelineData = [
  { year: "2018", event: "Company established in Ahmedabad.", id: "2018" },
  { year: "2019", event: "100+ clients milestone achieved.", id: "2019" },
  { year: "2020", event: "Production capacity expanded.", id: "2020" },
  { year: "2021", event: "Eco-friendly line introduced.", id: "2021" },
  { year: "2022", event: "National distribution network.", id: "2022" },
  { year: "2023", event: "Automated packaging system.", id: "2023" },
  { year: "Present", event: "Trusted eco-supplier across India.", id: "present" }
];

const About = () => {
  const factoryImages = useMemo(() => [F1, F3, F4, F5, F7, F8, F9], []);

  const [lightboxImage, setLightboxImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredImages, setFilteredImages] = useState(factoryImages);
  const [activeYear, setActiveYear] = useState("2018");

  const scrollRef = useRef(null);
  const heroRef = useRef(null);
  const manufacturingRef = useRef(null);
  const timelineRef = useRef(null);
  const galleryRef = useRef(null);

  /* ============================= */
  /* LOAD SAVED FILTER */
  /* ============================= */
  useEffect(() => {
    try {
      const saved = localStorage.getItem("factoryFilter");
      if (saved) setActiveFilter(saved);
    } catch (err) {
      console.warn("localStorage not available");
    }
  }, []);

  /* ============================= */
  /* FILTER IMAGES */
  /* ============================= */
  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredImages(factoryImages);
    } else {
      const filtered = factoryImages.filter((img) =>
        imageTags[img]?.includes(activeFilter)
      );
      setFilteredImages(filtered);
    }

    try {
      localStorage.setItem("factoryFilter", activeFilter);
    } catch {}
  }, [activeFilter, factoryImages]);

  /* ============================= */
  /* AUTO SCROLL GALLERY */
  /* ============================= */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let x = 0;
    let animationId;
    let paused = false;

    const move = () => {
      if (!paused) {
        x += 0.5;
        if (x >= el.scrollWidth / 2) x = 0;
        el.scrollLeft = x;
      }
      animationId = requestAnimationFrame(move);
    };

    const pause = () => (paused = true);
    const resume = () => (paused = false);

    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);

    animationId = requestAnimationFrame(move);

    return () => {
      cancelAnimationFrame(animationId);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, []);

  /* ============================= */
  /* TIMELINE OBSERVER */
  /* ============================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const year = entry.target.getAttribute("data-year");
            if (year) setActiveYear(year);
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0
      }
    );

    const blocks = document.querySelectorAll(".timeline-block-modern");
    blocks.forEach((el) => observer.observe(el));

    return () => {
      blocks.forEach((el) => observer.unobserve(el));
    };
  }, []);

  /* ============================= */
  /* SCROLL TO YEAR */
  /* ============================= */
  const scrollToYear = (year) => {
    const element = document.querySelector(`[data-year="${year}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setActiveYear(year);
    }
  };

  const filterButtons = [
    { id: "all", label: "All", emoji: "🏭" },
    { id: "machines", label: "Machines", emoji: "🏭" },
    { id: "packing", label: "Packing", emoji: "📦" },
    { id: "team", label: "Team", emoji: "👷" },
    { id: "process", label: "Process", emoji: "⚙️" }
  ];

  return (
    <section className="about-root">
      {/* HERO */}
      <div className="about-hero" ref={heroRef}>
        <img src={Bhai} alt="Owner" />
        <div className="hero-text">
          <h1>Radhe Dispoworld</h1>
          <p className="owner">Founded & Managed by Purv Patel</p>
          <p className="hero-desc">
            Since 2018, Radhe Dispoworld has been delivering high-quality,
            eco-friendly paper cups from Ahmedabad, Gujarat.
          </p>
        </div>
      </div>

      {/* INFO CARDS */}
      <div className="about-cards" ref={manufacturingRef}>
        <div className="info-card">
          <h3>🏭 Manufacturing</h3>
          <p>Premium disposable paper cups in multiple sizes.</p>
        </div>
        <div className="info-card">
          <h3>🎨 Customization</h3>
          <p>Logo printing & design-based production.</p>
        </div>
        <div className="info-card">
          <h3>🌱 Sustainability</h3>
          <p>Eco-friendly materials & processes.</p>
        </div>
      </div>

      {/* CONTACT */}
      <div className="contact-strip">
        <p>📍 Ahmedabad, Gujarat – 382430</p>
        <p>📧 radhedispoworld@gmail.com</p>
        <p>📞 +91 89800 05230</p>
      </div>

      {/* TIMELINE */}
      <div className="timeline-modern" ref={timelineRef}>
        <h2>Our Journey</h2>

        <div className="timeline-years">
          {timelineData.map((item) => (
            <button
              key={item.id}
              className={`year-button ${
                activeYear === item.id ? "active" : ""
              }`}
              onClick={() => scrollToYear(item.id)}
              type="button"
            >
              {item.year}
            </button>
          ))}
        </div>

        <div className="timeline-line-modern">
          {timelineData.map((item) => (
            <div
              key={item.id}
              className={`timeline-block-modern ${
                activeYear === item.id ? "active" : ""
              }`}
              data-year={item.id}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{item.year}</span>
                <p>{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GALLERY */}
      <div className="gallery-section" ref={galleryRef}>
        <h2>Factory Gallery</h2>

        <div className="gallery-filters">
          {filterButtons.map((filter) => (
            <button
              key={filter.id}
              className={`filter-button ${
                activeFilter === filter.id ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.id)}
              type="button"
            >
              <span className="filter-emoji">{filter.emoji}</span>
              {filter.label}
            </button>
          ))}
        </div>

        <div className="gallery-scroll" ref={scrollRef}>
          {[...filteredImages, ...filteredImages].map((img, i) => (
            <div
              key={i}
              className="gallery-item"
              onClick={() => setLightboxImage(img)}
            >
              <img src={img} alt={`Factory ${i + 1}`} />
              <div className="image-tags">
                {imageTags[img]?.map((tag) => (
                  <span key={tag} className="image-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
      {lightboxImage && (
        <div className="lightbox" onClick={() => setLightboxImage(null)}>
          <img src={lightboxImage} alt="Preview" />
          <button
            className="lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxImage(null);
            }}
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
};

export default About;
