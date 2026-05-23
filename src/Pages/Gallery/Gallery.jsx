import React, { useState } from "react";
import "./Gallery.css";

import i2 from "./GLEIMG/F2.jpg";
import i3 from "./GLEIMG/F3.jpg";
import i4 from "./GLEIMG/F4.jpg";
import i5 from "./GLEIMG/F5.jpg";

import A1 from "./GLEIMG/1.jpg";
import A2 from "./GLEIMG/Box.jpg";
import A3 from "./GLEIMG/Box_2.jpg";
import A4 from "./GLEIMG/M1.jpg";
import A5 from "./GLEIMG/M2.jpg";
import P12 from "./GLEIMG/Outside.png";

import P1 from "./GLEIMG/Product_1.jpg";
import P2 from "./GLEIMG/Product_2.jpg";
import P3 from "./GLEIMG/Product_3.jpg";
import P4 from "./GLEIMG/Product_4.jpg";
import P5 from "./GLEIMG/Product_5.jpg";
import P6 from "./GLEIMG/Product_6.jpg";
import P7 from "./GLEIMG/Product_7.jpg";
import P8 from "./GLEIMG/Product_8.jpg";
import P9 from "./GLEIMG/Product_9.jpg";
import P10 from "./GLEIMG/Product_10.jpg";
import P11 from "./GLEIMG/Product_11.jpg";

const Gallery = () => {
  const staff = [
    { id: 1, name: "Purv Patel", role: "CEO & Owner", image: i3 },
    { id: 2, name: "Family With Staff Members", role: "Quality Control", image: i2 },
    { id: 3, name: "Staff Members", role: "Team", image: i4 },
    { id: 4, name: "Family", role: "Support System", image: i5 },
  ];

  const galleryImages = [
    { id: 1, src: A1, caption: "Quality Area" },
    { id: 2, src: A2, caption: "Paper Cups Packaging" },
    { id: 3, src: A3, caption: "Storage Section" },
    { id: 4, src: A4, caption: "Production Machine" },
    { id: 5, src: A5, caption: "Manufacturing Unit" },
    { id: 6, src: P12, caption: "Factory Outside View" },
  ];

  const products = [
    { id: 1, name: "I Love Chai Cups", image: P1, category: "Designed Cups" },
    { id: 2, name: "Nescafe Cups", image: P2, category: "Designed Cups" },
    { id: 3, name: "Plain Cups", image: P3, category: "Plain Cups" },
    { id: 4, name: "Plain Cups", image: P4, category: "Plain Cups" },
    { id: 5, name: "Custom Design Cups", image: P5, category: "Fixed Designed Cups" },
    { id: 6, name: "Eco Friendly Cups", image: P6, category: "Eco Friendly Cups" },
    { id: 7, name: "Fixed Design Cups", image: P7, category: "Fixed Designed Cups" },
    { id: 8, name: "Unique Cups", image: P8, category: "Designed Cups" },
    { id: 9, name: "Cup Packets", image: P9, category: "Designed Cups" },
    { id: 10, name: "Cup Packets", image: P10, category: "Designed Cups" },
    { id: 11, name: "Premium Cups", image: P11, category: "Fixed Designed Cups" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightbox, setLightbox] = useState({ open: false, src: "", caption: "" });

  const categories = ["All", ...new Set(products.map(p => p.category))];
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(p => p.category === selectedCategory);

  return (
    <section className="gallery-root">
      {/* TEAM */}
<br/>
      <div className="gallery-section">
        <h2>Leadership & Team</h2>
        <div className="team-grid">
          {staff.map(p => (
            <div
              key={p.id}
              className="team-card"
              onClick={() =>
                setLightbox({ open: true, src: p.image, caption: `${p.name} – ${p.role}` })
              }
            >
              <img src={p.image} alt={p.name} />
              <div className="team-overlay">
                <h4>{p.name}</h4>
                <p>{p.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FACTORY */}
      <div className="gallery-section">
        <h2>Inside Our Factory</h2>
        <div className="factory-grid">
          {galleryImages.map(img => (
            <div
              key={img.id}
              className="factory-card"
              onClick={() =>
                setLightbox({ open: true, src: img.src, caption: img.caption })
              }
            >
              <img src={img.src} alt={img.caption} />
              <span>{img.caption}</span>
            </div>
          ))}
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="gallery-section gallery-section-last">
        <h2>Our Product Range</h2>

        <div className="filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map(p => (
            <div
              key={p.id}
              className="product-tile"
              onClick={() =>
                setLightbox({ open: true, src: p.image, caption: p.name })
              }
            >
              <img src={p.image} alt={p.name} />
              <div className="product-info">
                <h4>{p.name}</h4>
                <span>{p.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
      {lightbox.open && (
        <div className="lightbox" onClick={() => setLightbox({ open: false, src: "", caption: "" })}>
          <img src={lightbox.src} alt={lightbox.caption} />
          <p>{lightbox.caption}</p>
        </div>
      )}
    </section>
  );
};

export default Gallery;
