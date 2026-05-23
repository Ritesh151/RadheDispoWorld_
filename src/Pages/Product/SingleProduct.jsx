import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import "./SingleProduct.css";

// Import product images (same as in Product.jsx)
import img1 from "./Products/40_ML/40_ML.jpg";
import img2 from "./Products/40_ML/40_ML_1.jpg";
import img3 from "./Products/40_ML/40_ML_2.jpg";
import img4 from "./Products/50 ML/50_ML.jpg";
import img5 from "./Products/50 ML/50_ML_1.jpg";
import img6 from "./Products/50 ML/50_ic_wati.jpg";
import img7 from "./Products/50 ML/50_ic_wati.jpg";
import img8 from "./Products/50 ML/50ml ic wati.jpg";
import img9 from "./Products/65 ML/65_ML.jpg";
import img10 from "./Products/65 ML/65_ML_SP.jpg";
import img11 from "./Products/75_ML/75_ML.jpg";
import img12 from "./Products/75_ML/75_ML_1.jpg";
import img13 from "./Products/75_ML/75_ML_2.jpg";
import img14 from "./Products/75_ML/75_ML_SP.jpg";
import img15 from "./Products/100_ML/100_ML.jpg";
import img16 from "./Products/100_ML/100_ML_IC_WATI.jpg";
import img17 from "./Products/100_ML/100_ML_SP.jpg";
import img18 from "./Products/100_ML/100_ML_SP_1.jpg";
import img19 from "./Products/180_ML/180_ML.jpg";
import img20 from "./Products/180_ML/180_ML_Long.jpg";
import img21 from "./Products/200_ML/200_ML.jpg";
import img22 from "./Products/200_ML/200_ML_1.jpg";
import img23 from "./Products/200_ML/200_ML_Plain.jpg";
import img24 from "./Products/200_ML/200_ML_Spectra.jpg";
import img25 from "./Products/250_ML/250_ml_sp.jpg";
import img26 from "./Products/250_ML/250_ML_SP_Long.jpg";
import img27 from "./Products/Others/Box.jpg";
import img28 from "./Products/Others/Box_2.jpg";
import img29 from "./Products/Others/Cup_Family.jpg";
import img30 from "./Products/Others/Cup_Family_1.jpg";
import img31 from "./Products/Others/Cup_Family_2.jpg";
import img32 from "./Products/Others/Marketing_1.jpg";
import img33 from "./Products/Others/Other_1.jpg";
import img34 from "./Products/Others/Other_2.jpg";
import img35 from "./Products/Others/Product_1.jpg";
import img36 from "./Products/Others/Product_2.jpg";
import img37 from "./Products/Others/Product_3.jpg";
import img38 from "./Products/Others/Product_4.jpg";
import img39 from "./Products/Others/Product_5.jpg";
import img40 from "./Products/Others/Product_6.jpg";
import img41 from "./Products/Others/Product_7.jpg";
import img42 from "./Products/Others/Product_8.jpg";
import img43 from "./Products/Others/Product_9.jpg";
import img44 from "./Products/Others/Product_10.jpg";
import img45 from "./Products/Others/Product_11.jpg";
import img46 from "./Products/Machines/Machine_1.jpg";
import img47 from "./Products/Machines/Machine_2.jpg";
import img48 from "./Products/Machines/Machine_3.jpg";
import img49 from "./Products/Machines/Machine_4.jpg";
import img50 from "./Products/Machines/Machine_5.jpg";
import img51 from "./Products/Machines/6.jpg";
import img52 from "./Products/Machines/7.jpg";

// Product data matching Product.jsx
const manualProducts = [
  // 40 ML Category - 3 products
  {
    id: 1,
    name: "40 ML Paper Cup",
    category: "40 ML",
    Bharati: "35",
    Packet: "510",
    rate: "0.1360",
    rateOfPackets: "₹ 5.00",
    pscPerBox: "17010",
    image: img1,
  },
  {
    id: 2,
    name: "40 ML Paper Cup",
    category: "40 ML",
    Bharati: "35",
    Packet: "510",
    rate: "0.1360",
    rateOfPackets: "₹ 5.00",
    pscPerBox: "17010",
    image: img2,
  },
  {
    id: 3,
    name: "40 ML Paper Cup",
    category: "40 ML",
    Bharati: "35",
    Packet: "510",
    rate: "0.1360",
    rateOfPackets: "₹ 5.00",
    pscPerBox: "17010",
    image: img3,
  },
  // 50 ML Category - 3 products
  {
    id: 4,
    name: "50 ML Paper Cup",
    category: "50 ML",
    Bharati: "50",
    Packet: "156",
    rate: "0.2700",
    rateOfPackets: "₹ 6.13",
    pscPerBox: "7800",
    image: img4,
  },
  {
    id: 5,
    name: "50 ML Paper Cup",
    category: "50 ML",
    Bharati: "50",
    Packet: "156",
    rate: "0.2700",
    rateOfPackets: "₹ 6.13",
    pscPerBox: "7800",
    image: img5,
  },
  {
    id: 6,
    name: "50 ML IC WATI Paper Cup",
    category: "50 ML",
    Bharati: "50",
    Packet: "156",
    rate: "0.2700",
    rateOfPackets: "₹ 14",
    pscPerBox: "7800",
    image: img6,
  },
  // 50 IC WATI Category - 2 products
  {
    id: 7,
    name: "50 IC WATI Paper Cup",
    category: "50 IC WATI",
    Bharati: "50",
    Packet: "156",
    rate: "0.2700",
    rateOfPackets: "₹ 14",
    pscPerBox: "7800",
    image: img7,
  },
  {
    id: 8,
    name: "50 IC WATI Paper Cup",
    category: "50 IC WATI",
    Bharati: "50",
    Packet: "156",
    rate: "0.2700",
    rateOfPackets: "₹ 14",
    pscPerBox: "7800",
    image: img8,
  },
  // 65 ML Category - 2 products
  {
    id: 9,
    name: "65 ML Paper Cup",
    category: "65 ML",
    Bharati: "35",
    Packet: "285",
    rate: "0.1900",
    rateOfPackets: "₹ 7.00",
    pscPerBox: "11025",
    image: img9,
  },
  {
    id: 10,
    name: "65 ML SP Paper Cup",
    category: "65 ML",
    Bharati: "50",
    Packet: "285",
    rate: "0.2500",
    rateOfPackets: "₹ 12.50",
    pscPerBox: "11550",
    image: img10,
  },
  // 75 ML Category - 4 products
  {
    id: 11,
    name: "75 ML Paper Cup",
    category: "75 ML",
    Bharati: "35",
    Packet: "268",
    rate: "0.2225",
    rateOfPackets: "₹ 8.00",
    pscPerBox: "9380",
    image: img11,
  },
  {
    id: 12,
    name: "75 ML Paper Cup",
    category: "75 ML",
    Bharati: "35",
    Packet: "268",
    rate: "0.2225",
    rateOfPackets: "₹ 8.00",
    pscPerBox: "9380",
    image: img12,
  },
  {
    id: 13,
    name: "75 ML Paper Cup",
    category: "75 ML",
    Bharati: "35",
    Packet: "268",
    rate: "0.2225",
    rateOfPackets: "₹ 8.00",
    pscPerBox: "9380",
    image: img13,
  },
  {
    id: 14,
    name: "75 ML SP Paper Cup",
    category: "75 ML",
    Bharati: "35",
    Packet: "268",
    rate: "0.2700",
    rateOfPackets: "₹ 9.45",
    pscPerBox: "9380",
    image: img14,
  },
  // 100 ML Category - 4 products
  {
    id: 15,
    name: "100 ML Paper Cup",
    category: "100 ML",
    Bharati: "50",
    Packet: "130",
    rate: "0.2500",
    rateOfPackets: "₹ 13.50",
    pscPerBox: "6500",
    image: img15,
  },
  {
    id: 16,
    name: "100 ML IC WATI Paper Cup",
    category: "100 ML",
    Bharati: "50",
    Packet: "80",
    rate: "0.3600",
    rateOfPackets: "₹ 18.00",
    pscPerBox: "4000",
    image: img16,
  },
  {
    id: 17,
    name: "100 ML SP Paper Cup",
    category: "100 ML",
    Bharati: "50",
    Packet: "130",
    rate: "0.2900",
    rateOfPackets: "₹ 15.00",
    pscPerBox: "6500",
    image: img17,
  },
  {
    id: 18,
    name: "100 ML SP Paper Cup",
    category: "100 ML",
    Bharati: "50",
    Packet: "130",
    rate: "0.3000",
    rateOfPackets: "₹ 15.00",
    pscPerBox: "6500",
    image: img18,
  },
  // 180 ML Category - 2 products
  {
    id: 19,
    name: "180 ML Paper Cup",
    category: "180 ML",
    Bharati: "50",
    Packet: "80",
    rate: "0.4300",
    rateOfPackets: "₹ 21.50",
    pscPerBox: "4000",
    image: img19,
  },
  {
    id: 20,
    name: "180 ML Long Paper Cup",
    category: "180 ML",
    Bharati: "50",
    Packet: "120",
    rate: "0.2900",
    rateOfPackets: "₹ 14.50",
    pscPerBox: "6000",
    image: img20,
  },
  // 200 ML Category - 4 products
  {
    id: 21,
    name: "200 ML Paper Cup",
    category: "200 ML",
    Bharati: "50",
    Packet: "105",
    rate: "0.3600",
    rateOfPackets: "₹ 20.00",
    pscPerBox: "4400",
    image: img21,
  },
  {
    id: 22,
    name: "200 ML Paper Cup SP",
    category: "200 ML",
    Bharati: "50",
    Packet: "105",
    rate: "0.3600",
    rateOfPackets: "₹ 20.00",
    pscPerBox: "4400",
    image: img22,
  },
  {
    id: 23,
    name: "200 ML Plain Paper Cup: Long",
    category: "200 ML",
    Bharati: "50",
    Packet: "108",
    rate: "0.3600",
    rateOfPackets: "₹ 20.00",
    pscPerBox: "4950",
    image: img23,
  },
  {
    id: 24,
    name: "200 ML Spectra Paper Cup",
    category: "200 ML",
    Bharati: "50",
    Packet: "108",
    rate: "0.3600",
    rateOfPackets: "₹ 20.00",
    pscPerBox: "4950",
    image: img24,
  },
  // 250 ML Category - 3 products
  {
    id: 25,
    name: "250 ML SP Paper Cup",
    category: "250 ML",
    Bharati: "50",
    Packet: "80",
    rate: "0.5800",
    rateOfPackets: "₹ 29.00",
    pscPerBox: "4000",
    image: img25,
  },
  {
    id: 26,
    name: "250 ML SP Long Paper Cup",
    category: "250 ML",
    Bharati: "50",
    Packet: "108",
    rate: "0.4700",
    rateOfPackets: "₹ 23.50",
    pscPerBox: "4950",
    image: img26,
  },
  {
    id: 27,
    name: "250 ML SP Cut Paper Cup",
    category: "250 ML",
    Bharati: "50",
    Packet: "80",
    rate: "0.5600",
    rateOfPackets: "₹ 28.00",
    pscPerBox: "4000",
    image: img26,
  },
  // Box Category - 2 products
  {
    id: 28,
    name: "Paper Cup Box",
    category: "Box",
    Bharati: "50",
    Packet: "108",
    rate: "0.3600",
    rateOfPackets: "₹ 20.00",
    pscPerBox: "4950",
    image: img27,
  },
  {
    id: 29,
    name: "Paper Cup Box",
    category: "Box",
    Bharati: "50",
    Packet: "110",
    rate: "0.3800",
    rateOfPackets: "₹ 21.00",
    pscPerBox: "5000",
    image: img28,
  },
  // Cup Family Category - 3 products
  {
    id: 30,
    name: "Paper Cup Family Set",
    category: "Cup Family",
    Bharati: "50",
    Packet: "108",
    rate: "0.4700",
    rateOfPackets: "₹ 23.50",
    pscPerBox: "4950",
    image: img29,
  },
  {
    id: 31,
    name: "Paper Cup Family Set",
    category: "Cup Family",
    image: img30,
  },
  {
    id: 32,
    name: "Paper Cup Family Set",
    category: "Cup Family",
    image: img31,
  },
  // Marketing Category - 1 product
  {
    id: 33,
    name: "Marketing Material",
    category: "Marketing",
    image: img32,
  },
  // Other Category - 2 products
  {
    id: 34,
    name: "Other Paper Products - Set 1",
    category: "Other",
    image: img33,
  },
  {
    id: 35,
    name: "Other Paper Products - Set 2",
    category: "Other",
    image: img34,
  },
  // Product Category - 11 products
  {
    id: 36,
    name: "Custom Designed Paper Cups Product 1",
    category: "Product",
    image: img35,
  },
  {
    id: 37,
    name: "Custom Designed Paper Cups Product 2",
    category: "Product",
    image: img36,
  },
  {
    id: 38,
    name: "Custom Designed Paper Cups Product 3",
    category: "Product",
    image: img37,
  },
  {
    id: 39,
    name: "Custom Designed Paper Cups Product 4",
    category: "Product",
    image: img38,
  },
  {
    id: 40,
    name: "Custom Designed Paper Cups Product 5",
    category: "Product",
    image: img39,
  },
  {
    id: 41,
    name: "Custom Designed Paper Cups Product 6",
    category: "Product",
    image: img40,
  },
  {
    id: 42,
    name: "Custom Designed Paper Cups Product 7",
    category: "Product",
    image: img41,
  },
  {
    id: 43,
    name: "Custom Designed Paper Cups Product 8",
    category: "Product",
    image: img42,
  },
  {
    id: 44,
    name: "Custom Designed Paper Cups Product 9",
    category: "Product",
    image: img43,
  },
  {
    id: 45,
    name: "Custom Designed Paper Cups Product 10",
    category: "Product",
    image: img44,
  },
  {
    id: 46,
    name: "Custom Designed Paper Cups Product 11",
    category: "Product",
    image: img45,
  },
  // Machines Category - 7 products
  {
    id: 47,
    name: "RG-450 Paper Cup Making Machine",
    category: "Machines",
    rateOfPackets: "Price: ₹ 4,50,000/-",
    Speed: "60-80 cups/min",
    Power: "3.5 kW",
    Weight: "1800 kg",
    Features: "Automatic paper feeding, photoelectric detection, cup counting, bottom heating system, suitable for 140-250 GSM paper",
    Warranty: "1 Year Spare Part Warranty",
    image: img46,
  },
  {
    id: 48,
    name: "RG-500 Paper Cup Making Machine",
    category: "Machines",
    rateOfPackets: "Price: ₹ 4,50,000 /-",
    image: img47,
  },
  {
    id: 49,
    name: "RG-600 Paper Cup Making Machine Normal",
    category: "Machines",
    rate: "4,75,000",
    rateOfPackets: "Price: ₹ 4,75,000 /-",
    image: img48,
  },
  {
    id: 50,
    name: "RG-700 Paper Cup Making Machine Normal Speed",
    category: "Machines",
    rate: "5,00,000",
    rateOfPackets: "Price: ₹ 5,00,000 /-",
    image: img49,
  },
  {
    id: 51,
    name: "RG-1000 Paper Cup Making Machine Open Cam",
    category: "Machines",
    rate: "7,000,000",
    rateOfPackets: "Price: ₹ 7,00,000 /-",
    image: img50,
  },
  {
    id: 52,
    name: "RG-1300 Paper Cup Making Machine High Speed",
    category: "Machines",
    Speed: "100-130",
    Text: "Open Cam Machine\nDirect Bottom System\nAuto Lubrication System\nAuto Collector Counting System\nAir Compressor System\nHeavy Machinery\nFully Automatic Machine\n\nHigh Speed Machine\n140-250 Gsm Paper Running\n1Year Spare Part Warranty",
    rate: "₹11,00,000",
    rateOfPackets: "Price: ₹ 11,00,000 /-",
    image: img51,
  },
  {
    id: 53,
    name: "RG-1400 Paper Cup Making Machine High Speed",
    category: "Machines",
    Speed: "100-130",
    Text: "Open Cam Machine\nDirect Bottom System\nAuto Lubrication System\nAuto Collector Counting System\nAir Compressor System\nHeavy Machinery\nFully Automatic Machine\n\nHigh Speed Machine\n140-250 Gsm Paper Running\n1Year Spare Part Warranty",
    rate: "12,00,000/-",
    rateOfPackets: "Price: ₹ 12,00,000 /-",
    image: img52,
  },
];

function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [packets, setPackets] = useState(0);
  const [boxes, setBoxes] = useState(0);
  const [customAmount, setCustomAmount] = useState("");
  const [useCustomAmount, setUseCustomAmount] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  // Get product from static data or location state
  const productFromState = location.state && location.state.product ? location.state.product : null;
  const product = productFromState || manualProducts.find((p) => p.id === Number(id));

  // SEO Title and Description
  const seoTitle = product ? `${product.name} | Bharati Paper Cups` : "Product Not Found | Bharati Paper Cups";
  const seoDescription = product 
    ? `Buy ${product.name} from Bharati Paper Cups. Category: ${product.category}. ${product.rateOfPackets ? `Price: ${product.rateOfPackets}` : ''} Get quote and bulk order discounts.`
    : "Product not found. Browse our collection of paper cups and machines at Bharati Paper Cups.";

  if (!product) {
    return (
      <div className="single-product-root">
        <Helmet>
          <title>{seoTitle}</title>
          <meta name="description" content={seoDescription} />
        </Helmet>
        <div className="single-product-wrapper">
          <div className="not-found">
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist or has been removed.</p>
            <button onClick={() => navigate("/products")}>Back to Products</button>
          </div>
        </div>
      </div>
    );
  }

  const packetCount = !isNaN(product.Packet) && product.Packet !== "N/A" ? parseInt(product.Packet) : 0;
  const boxPcs = !isNaN(product.pscPerBox) && product.pscPerBox !== "N/A" ? parseInt(product.pscPerBox) : 0;
  const packetRate = 
      (typeof product.rateOfPackets === "string" && product.rateOfPackets.startsWith("₹")) 
        ? parseFloat(product.rateOfPackets.replace(/[₹\s]/g, "")) 
        : 0;
  // Fallback per piece rate
  const perPieceRate = !isNaN(product.rate) && product.rate !== "N/A"
    ? parseFloat(product.rate)
    : (packetCount > 0 && packetRate > 0 ? packetRate / packetCount : 0);

  // Total pieces calculation
  const getTotalPieces = () => {
    return packets * packetCount + boxes * boxPcs;
  };

  // Price calculation
  const calculateTotalPrice = () => {
    if (useCustomAmount && customAmount && !isNaN(customAmount) && customAmount !== "") {
      return (getTotalPieces() * parseFloat(customAmount)).toFixed(2);
    }
    // Per-packet price
    let total = 0;
    if (packetCount > 0 && packetRate > 0) {
      total += packets * packetRate;
    }
    // Boxes
    if (boxPcs > 0 && perPieceRate > 0) {
      total += boxes * boxPcs * perPieceRate;
    }
    return total.toFixed(2);
  };

  const handlePacketsChange = (e) => {
    const value = Math.max(0, parseInt(e.target.value) || 0);
    setPackets(value);
  };
  const handleBoxesChange = (e) => {
    const value = Math.max(0, parseInt(e.target.value) || 0);
    setBoxes(value);
  };

  const incrementPackets = () => setPackets((p) => p + 1);
  const decrementPackets = () => setPackets((p) => Math.max(0, p - 1));

  const incrementBoxes = () => setBoxes((b) => b + 1);
  const decrementBoxes = () => setBoxes((b) => Math.max(0, b - 1));

  const handleGetQuote = () => {
    let message = `Hello, I am interested in "${product.name}" from category "${product.category}".\n\n`;
    if (packets > 0) message += `📦 Packets: ${packets}\n`;
    if (boxes > 0) message += `📦 Boxes: ${boxes}\n`;
    message += `📊 Total pieces: ${getTotalPieces()}\n`;
    if (useCustomAmount && customAmount && !isNaN(customAmount) && customAmount !== "") {
      message += `💰 Custom amount per piece: ₹${customAmount}\n`;
    }
    message += `💰 Total amount: ₹${calculateTotalPrice()}\n\n`;
    message += `Please provide me the quote.`;
    
    const url = `https://wa.me/918980005230?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    
    setToast({
      show: true,
      message: "Opening WhatsApp...",
      type: "success"
    });
    
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  };

  return (
    <div className="single-product-root">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="keywords" content={`${product.name}, ${product.category}, paper cups, paper cup machine, Bharati Paper Cups, buy paper cups online`} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={typeof window !== "undefined" ? window.location.href : `https://bharatipapercups.com/products/${id}`} />
        <meta property="og:site_name" content="Bharati Paper Cups" />
        <link rel="canonical" href={typeof window !== "undefined" ? window.location.href : `https://bharatipapercups.com/products/${id}`} />
      </Helmet>

      <div className="single-product-wrapper">
        <div className="single-product">
          <button className="back-button" onClick={() => navigate(-1)}>
            ← Back to Products
          </button>
          
          <h2>{product.name}</h2>
          <p>Category: {product.category}</p>
          
          <div className="image-container">
            {product.image ? (
              <img src={product.image} alt={product.name} loading="lazy" />
            ) : (
              <div className="placeholder-img">📦</div>
            )}
          </div>
          
          <div className="product-details">
            {packetRate > 0 && packetCount > 0 && (
              <p>
                <strong>Price per Packet:</strong> ₹{packetRate.toFixed(2)} ({packetCount} pcs/packet)
              </p>
            )}
            {boxPcs > 0 && (
              <p>
                <strong>Pcs per Box:</strong> {boxPcs}
              </p>
            )}
            {perPieceRate > 0 && (
              <p>
                <strong>Price per Piece:</strong> ₹{perPieceRate.toFixed(4)}
              </p>
            )}
            {product.Speed && (
              <p>
                <strong>Speed:</strong> {product.Speed}
              </p>
            )}
            {product.Power && (
              <p>
                <strong>Power:</strong> {product.Power}
              </p>
            )}
            {product.Weight && (
              <p>
                <strong>Weight:</strong> {product.Weight}
              </p>
            )}
            {product.Warranty && (
              <p>
                <strong>Warranty:</strong> {product.Warranty}
              </p>
            )}
            {product.Features && (
              <p>
                <strong>Features:</strong> {product.Features}
              </p>
            )}
            {product.Text && (
              <p style={{ whiteSpace: 'pre-line' }}>
                <strong>Specifications:</strong><br />
                {product.Text}
              </p>
            )}
          </div>

          <div className="quantity-selectors">
            {packetCount > 0 && (
              <div className="quantity-selector">
                <label htmlFor="packets">Number of Packets:</label>
                <div className="quantity-controls">
                  <button 
                    type="button" 
                    className="increment-button"
                    onClick={decrementPackets}
                    aria-label="Decrease packets"
                  >-</button>
                  <input
                    type="number"
                    id="packets"
                    min="0"
                    value={packets}
                    onChange={handlePacketsChange}
                    aria-label="Packet quantity"
                  />
                  <button 
                    type="button" 
                    className="increment-button"
                    onClick={incrementPackets}
                    aria-label="Increase packets"
                  >+</button>
                </div>
              </div>
            )}
            
            {boxPcs > 0 && (
              <div className="quantity-selector">
                <label htmlFor="boxes">Number of Boxes:</label>
                <div className="quantity-controls">
                  <button 
                    type="button" 
                    className="increment-button"
                    onClick={decrementBoxes}
                    aria-label="Decrease boxes"
                  >-</button>
                  <input
                    type="number"
                    id="boxes"
                    min="0"
                    value={boxes}
                    onChange={handleBoxesChange}
                    aria-label="Box quantity"
                  />
                  <button 
                    type="button" 
                    className="increment-button"
                    onClick={incrementBoxes}
                    aria-label="Increase boxes"
                  >+</button>
                </div>
              </div>
            )}

            <div className="custom-amount-selector">
              <label>
                <input
                  type="checkbox"
                  checked={useCustomAmount}
                  onChange={() => setUseCustomAmount(!useCustomAmount)}
                />
                Use custom amount per piece
              </label>
              {useCustomAmount && (
                <div className="custom-amount-input">
                  <label htmlFor="customAmount">Amount per piece (₹):</label>
                  <input
                    type="number"
                    id="customAmount"
                    min="0"
                    step="0.01"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Enter amount"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="total-price">
            <h3>Total Pieces: {getTotalPieces().toLocaleString()}</h3>
            <h3>Total Price: ₹{Number(calculateTotalPrice()).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
          </div>

          <button
            className="quote-btn"
            onClick={handleGetQuote}
            disabled={packets === 0 && boxes === 0}
          >
            Get Quote on WhatsApp
          </button>
        </div>
      </div>

      {/* WhatsApp Float Button - exactly like Contact.css */}
      <a
        href="https://wa.me/918980005230"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        📱
      </a>

      {/* Toast Notification - exactly like Contact.css */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default SingleProduct;