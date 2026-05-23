import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet";
import "./Home.css";

/* HERO IMAGES */
import hero1 from "./1.png";
import hero2 from "./2.png";
import hero3 from "./3.png";
import hero4 from "./4.png";
import hero5 from "./5.png";

/* PRODUCT IMAGES */
import cup1 from "./35_40ml.jpg";
import cup2 from "./50ml.jpg";
import cup3 from "./50ml ic wati.jpg";
import cup4 from "./75ml.jpg";
import cup5 from "./100ml.jpg";
import cup6 from "./100sp.jpg";
import cup7 from "./150sp.jpg";
import cup8 from "./180ml.jpg";
import cup9 from "./200ml.jpg";
import cup10 from "./200sp.jpg";

/* NEW IMAGES */
import wmap from "./wmap.jpg"; // World map image

const PRODUCTS = [
  { img: cup1, label: "35 / 40 ML" },
  { img: cup2, label: "50 ML" },
  { img: cup3, label: "50 IC WATI" },
  { img: cup4, label: "75 ML" },
  { img: cup5, label: "100 ML" },
  { img: cup6, label: "100 SP" },
  { img: cup7, label: "150 SP" },
  { img: cup8, label: "180 ML" },
  { img: cup9, label: "200 ML" },
  { img: cup10, label: "200 SP" }
];

/* ================= CUP STRESS SIMULATOR ================= */

const CupStressSimulator = () => {
  const [activeTest, setActiveTest] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const cupRef = useRef(null);

  const tests = [
    { id: "hot", icon: "🔥", label: "Hot Tea", description: "Heat resistant up to 95°C" },
    { id: "cold", icon: "❄️", label: "Ice Test", description: "Stable with cold beverages" },
    { id: "leak", icon: "💧", label: "Leak Test", description: "No leakage guaranteed" },
    { id: "squeeze", icon: "✋", label: "Squeeze Test", description: "Maintains shape under pressure" }
  ];

  const runTest = (testId) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setActiveTest(testId);
    
    // Reset animation
    if (cupRef.current) {
      cupRef.current.style.animation = 'none';
      void cupRef.current.offsetHeight; // Trigger reflow
      // Apply animation based on test
      switch(testId) {
        case 'hot':
          cupRef.current.style.animation = 'hotTest 2s ease-in-out';
          break;
        case 'cold':
          cupRef.current.style.animation = 'coldTest 2s ease-in-out';
          break;
        case 'leak':
          cupRef.current.style.animation = 'leakTest 2.5s ease-in-out';
          break;
        case 'squeeze':
          cupRef.current.style.animation = 'squeezeTest 2s ease-in-out';
          break;
        default:
          break;
      }
    }
    
    // Reset after animation
    setTimeout(() => {
      setIsAnimating(false);
    }, 2500);
  };

  return (
    <section className="stress-simulator-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Cup Stress Simulator</h2>
          <p className="section-subtitle">Test our cup's durability with interactive simulations</p>
        </div>
        
        <div className="simulator-container">
          <div className="cup-display-area">
            <div className="cup-wrapper">
              <div 
                ref={cupRef}
                className={`test-cup ${activeTest ? `active-${activeTest}` : ''}`}
              >
                <div className="cup-body">
                  <div className="cup-rim"></div>
                  <div className="cup-wall"></div>
                  <div className="cup-base"></div>
                </div>
              </div>
              
              <div className="test-status">
                {activeTest ? (
                  <div className={`status-message ${activeTest}`}>
                    <div className="status-icon">
                      {tests.find(t => t.id === activeTest)?.icon}
                    </div>
                    <div className="status-text">
                      <strong>{tests.find(t => t.id === activeTest)?.label}</strong>
                      <p>Test passed: {tests.find(t => t.id === activeTest)?.description}</p>
                    </div>
                  </div>
                ) : (
                  <div className="status-message idle">
                    <div className="status-icon">☕</div>
                    <div className="status-text">
                      <strong>Premium Paper Cup</strong>
                      <p>Click a test to see its durability</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="test-controls">
            <div className="test-buttons">
              {tests.map((test) => (
                <button
                  key={test.id}
                  className={`test-btn ${activeTest === test.id ? 'active' : ''} ${isAnimating ? 'disabled' : ''}`}
                  onClick={() => runTest(test.id)}
                  disabled={isAnimating}
                >
                  <span className="test-icon">{test.icon}</span>
                  <span className="test-label">{test.label}</span>
                </button>
              ))}
            </div>
            
            <div className="test-info">
              <h4 className="info-title">What We Test:</h4>
              <ul className="test-features">
                <li><span className="feature-icon">✅</span> No leakage even with hot liquids</li>
                <li><span className="feature-icon">✅</span> No deformation with cold drinks</li>
                <li><span className="feature-icon">✅</span> Waterproof double-layer construction</li>
                <li><span className="feature-icon">✅</span> Rigid rim maintains shape</li>
                <li><span className="feature-icon">✅</span> Food-grade materials only</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="quality-badge">
          <div className="badge-icon">🏆</div>
          <div className="badge-content">
            <h4>Industry-Standard Quality</h4>
            <p>All cups pass rigorous testing for food safety and durability</p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= BUSINESS INQUIRY FORM ================= */

const BusinessInquiryForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    quantity: "",
    cupSize: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Business Inquiry Submitted:", formData);
    alert("Thank you for your inquiry! We'll contact you shortly.");
    onClose();
    setFormData({ name: "", email: "", phone: "", quantity: "", cupSize: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="inquiry-modal-overlay" onClick={onClose}>
      <div className="inquiry-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>×</button>
        <div className="modal-header">
          <h3>Business Inquiry</h3>
          <p className="modal-subtitle">Get bulk pricing & request samples</p>
        </div>
        
        <form onSubmit={handleSubmit} className="inquiry-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Smith"
              className="form-input"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Phone *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 12345 67890"
                className="form-input"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="quantity">Estimated Quantity *</label>
              <select
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
                className="form-select"
              >
                <option value="">Select Quantity</option>
                <option value="1000-5000">1,000 - 5,000 units</option>
                <option value="5000-10000">5,000 - 10,000 units</option>
                <option value="10000-50000">10,000 - 50,000 units</option>
                <option value="50000+">50,000+ units</option>
                <option value="custom">Custom Requirement</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="cupSize">Cup Size *</label>
              <select
                id="cupSize"
                name="cupSize"
                value={formData.cupSize}
                onChange={handleChange}
                required
                className="form-select"
              >
                <option value="">Select Cup Size</option>
                <option value="35-40ml">35/40 ML</option>
                <option value="50ml">50 ML</option>
                <option value="75ml">75 ML</option>
                <option value="100ml">100 ML</option>
                <option value="150ml">150 ML</option>
                <option value="200ml">200 ML</option>
                <option value="custom">Custom Size</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Additional Requirements</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your specific requirements, customization needs, or any questions..."
              rows="3"
              className="form-textarea"
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Submit Inquiry
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ================= FLOATING BUSINESS INQUIRY CTA ================= */

const FloatingBusinessCTA = ({ onOpen }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      {!isMobile ? (
        <div className="floating-cta-desktop">
          <button className="floating-btn" onClick={onOpen}>
            <span className="floating-icon">📞</span>
            <span className="floating-text">Business Inquiry</span>
          </button>
        </div>
      ) : (
        <div className="floating-cta-mobile">
          <button className="mobile-floating-btn" onClick={onOpen}>
            <span className="mobile-btn-icon">📞</span>
            <span>Business Inquiry</span>
          </button>
        </div>
      )}
    </>
  );
};

/* ================= CIRCULAR SECTION ================= */

const CircularCupSection = () => {
  const ringRef = useRef(null);
  const frameRef = useRef(null);
  const angleRef = useRef(0);

  const [speed, setSpeed] = useState(0.12);
  const [active, setActive] = useState(0);
  const [radius, setRadius] = useState(180);

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth <= 480) {
        setRadius(100);
      } else if (window.innerWidth <= 768) {
        setRadius(120);
      } else {
        setRadius(180);
      }
    };

    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  useEffect(() => {
    const animate = () => {
      angleRef.current += speed;
      if (ringRef.current) {
        ringRef.current.style.transform = `rotate(${angleRef.current}deg)`;
      }

      const step = 360 / PRODUCTS.length;
      const index = Math.round((angleRef.current % 360) / step) % PRODUCTS.length;

      setActive(index < 0 ? index + PRODUCTS.length : index);
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [speed]);

  return (
    <section className="circular-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Our Premium Cup Range</h2>
          <p className="section-subtitle">Auto-rotating • Click to highlight</p>
        </div>

        <div className="speed-controls">
          <button 
            className={`speed-btn ${speed === 0.06 ? 'active' : ''}`} 
            onClick={() => setSpeed(0.06)}
          >
            Slow
          </button>
          <button 
            className={`speed-btn ${speed === 0.12 ? 'active' : ''}`} 
            onClick={() => setSpeed(0.12)}
          >
            Normal
          </button>
          <button 
            className={`speed-btn ${speed === 0.22 ? 'active' : ''}`} 
            onClick={() => setSpeed(0.22)}
          >
            Fast
          </button>
        </div>

        <div className="circle-container">
          <div className="circle-wrapper">
            <div className="circle-ring" ref={ringRef}>
              {PRODUCTS.map((item, i) => {
                const deg = (360 / PRODUCTS.length) * i;
                const isActive = active === i;
                
                return (
                  <div
                    key={i}
                    className={`circle-item ${isActive ? "active" : ""}`}
                    style={{
                      transform: `rotate(${deg}deg) translate(${radius}px) rotate(-${deg}deg)`
                    }}
                    onClick={() => setActive(i)}
                  >
                    <div className="item-wrapper">
                      <img 
                        src={item.img} 
                        alt={item.label}
                      />
                      <div className="item-label">
                        <span>{item.label}</span>
                      </div>
                      {isActive && <div className="active-indicator"></div>}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="orbital-ring"></div>
            <div className="orbital-ring inner-ring"></div>
            
            <div className="circle-center">
              <div className="center-content">
                <div className="center-icon">🥤</div>
                <h3>Best From</h3>
                <strong>Day One</strong>
                <div className="center-highlight">Premium Quality</div>
              </div>
            </div>
          </div>
        </div>

        <div className="active-product-info">
          <div className="active-image">
            <img src={PRODUCTS[active].img} alt={PRODUCTS[active].label} />
          </div>
          <div className="active-details">
            <h3>{PRODUCTS[active].label}</h3>
            <p>Eco-friendly • Food-grade • Premium paper cups</p>
            <button className="view-details-btn">View Details</button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= GLOBAL SECTION ================= */

const GlobalSection = () => {
  return (
    <section className="global-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">
            <span>Trusted Across Borders</span>
          </h2>
          <p className="section-subtitle">
            Delivering sustainable packaging solutions worldwide
          </p>
        </div>
        <div className="global-content">
          <img 
            src={wmap} 
            alt="World Map showing export countries" 
            className="world-map-image" 
            loading="eager" 
          />
          <p className="global-description">
            <strong>RadheDispoWorld Paper Cup</strong> proudly exports to <strong>UAE, USA, Canada, UK, Australia</strong> and beyond—serving businesses worldwide with consistent quality, innovative designs, and eco-conscious packaging solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

/* ================= FOOTER PREVIEW CTA ================= */

const FooterPreviewCTA = () => {
  return (
    <section className="footer-preview-cta">
      <div className="section-container">
        <div className="section-header">
          <h2 className="cta-title">Ready to partner with a reliable paper cup manufacturer?</h2>
          <p className="cta-subtitle">Join thousands of satisfied businesses worldwide</p>
        </div>
        
        <div className="cta-buttons">
          <a href="/catalog.pdf" className="cta-btn catalog-btn" download>
            <span className="btn-icon">📄</span>
            <span className="btn-text">Download Catalog</span>
          </a>
          <a href="/contact" className="cta-btn contact-btn">
            <span className="btn-icon">📞</span>
            <span className="btn-text">Contact Sales Team</span>
          </a>
        </div>
        
        <div className="cta-features">
          <div className="feature">
            <div className="feature-icon">🚚</div>
            <div className="feature-text">
              <strong>Global Shipping</strong>
              <p>Doorstep delivery worldwide</p>
            </div>
          </div>
          <div className="feature">
            <div className="feature-icon">🏭</div>
            <div className="feature-text">
              <strong>Bulk Orders</strong>
              <p>Competitive pricing for bulk</p>
            </div>
          </div>
          <div className="feature">
            <div className="feature-icon">🎨</div>
            <div className="feature-text">
              <strong>Custom Printing</strong>
              <p>Your logo, your design</p>
            </div>
          </div>
          <div className="feature">
            <div className="feature-icon">🌱</div>
            <div className="feature-text">
              <strong>Eco-friendly</strong>
              <p>Biodegradable options</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= HOME COMPONENT ================= */

const Home = () => {
  const heroes = [hero1, hero2, hero3, hero4, hero5];
  const [heroIndex, setHeroIndex] = useState(0);
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  useEffect(() => {
    const id = setInterval(
      () => setHeroIndex((i) => (i + 1) % heroes.length),
      3000
    );
    return () => clearInterval(id);
  }, [heroes.length]);

  return (
    <div className="home-root">
      <Helmet>
        <title>RadheDispoWorld | Paper Cup Manufacturer</title>
      </Helmet>

      {/* Floating Business CTA */}
      <FloatingBusinessCTA onOpen={() => setShowInquiryForm(true)} />
      
      {/* Business Inquiry Modal */}
      <BusinessInquiryForm 
        isOpen={showInquiryForm} 
        onClose={() => setShowInquiryForm(false)} 
      />

      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${heroes[heroIndex]})` }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h2>Best From Day One</h2>
          <h1>Packaging With Purpose</h1>
          <p>Eco-friendly disposable paper cups for modern businesses.</p>
          <a href="/products" className="primary-btn">Explore Products</a>
        </div>
      </section>

      {/* Circular Cup Section */}
      <CircularCupSection />

      {/* Cup Stress Simulator */}
      <CupStressSimulator />

      {/* Global Section */}
      <GlobalSection />

      {/* Footer Preview CTA */}
      <FooterPreviewCTA />
    </div>
  );
};

export default Home;