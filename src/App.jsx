import React from 'react'
import { motion } from 'framer-motion'
import LeopardAnimation from './LeopardAnimation'

const showcases = [
  {
    id: "showcase-1",
    title: "Zero Gravity. Infinite Speeds.",
    subtitle: "Puma Nitro X F1 Collection",
    description: "Experience the ultimate aerodynamic profile built for hyper-velocity racing and everyday street style. Propel forward with the revolutionary NITRO foam technology.",
    image: "/nitro-sneaker.png",
    color: "#d80000"
  },
  {
    id: "showcase-2",
    title: "Aston Martin Aramco F1®",
    subtitle: "Fade NITRO™ - Green Lux Edition",
    description: "Engineered in collaboration with Aston Martin. A striking neon profile meets track-inspired carbon plating for responsive agility like never before seen on the streets.",
    image: "/aston-sneaker.png",
    color: "#0fbf0f"
  },
  {
    id: "showcase-3",
    title: "Ethereal Comfort. Pearl Pink.",
    subtitle: "Fade NITRO™ Horizon",
    description: "Soft hues, brutal performance. Wrapped in silver and warm white, this running-inspired silhouette redefines casual velocity for the modern athlete.",
    image: "/pearl-sneaker.png",
    color: "#ffc0cb"
  }
];

const products = [
  {
    id: 1,
    title: "BMW M Motorsport Fade Nitro",
    colorway: "Puma White",
    price: "₹10,999",
    colors: "2 Colors",
    image: "/nitro-sneaker.png"
  },
  {
    id: 2,
    title: "PUMA x ASTON MARTIN ARAMCO F1® Fade NITRO™",
    colorway: "Green Lux-Lime",
    price: "₹10,999",
    colors: "3 Colors",
    image: "/aston-sneaker.png"
  },
  {
    id: 3,
    title: "BMW M Motorsport Fade Nitro",
    colorway: "Puma Black",
    price: "₹10,999",
    colors: "2 Colors",
    image: "/nitro-sneaker.png"
  },
  {
    id: 4,
    title: "Fade NITRO™",
    colorway: "Silver-White-Red",
    price: "₹9,999",
    colors: "2 Colors",
    image: "/pearl-sneaker.png"
  },
  {
    id: 5,
    title: "Fade NITRO™",
    colorway: "Black-Dark Gray-Silver",
    price: "₹9,999",
    colors: "3 Colors",
    image: "/aston-sneaker.png"
  },
  {
    id: 6,
    title: "PUMA x ASTON MARTIN ARAMCO F1® Fade NITRO™",
    colorway: "Lime Shimmer-Green Lux",
    price: "₹10,999",
    colors: "2 Colors",
    image: "/aston-sneaker.png"
  },
  {
    id: 7,
    title: "Fade NITRO™",
    colorway: "Silver-Warm White-Pearl Pink",
    price: "₹9,999",
    colors: "3 Colors",
    image: "/pearl-sneaker.png"
  },
  {
    id: 8,
    title: "Fade Nitro V2 Running-Inspired",
    colorway: "Gray Echo-Shadow Gray-Red",
    price: "₹9,999",
    colors: "2 Colors",
    image: "/nitro-sneaker.png"
  }
];

function ShowcaseItem({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <div className="showcase-item">
      <div className={`showcase-content ${isEven ? 'row' : 'row-reverse'}`}>
        <motion.div 
          className="text-col"
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >
          <motion.h4 
            style={{ color: item.color }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false }}
          >
            {item.subtitle}
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: false }}
          >
            {item.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: false }}
          >
            {item.description}
          </motion.p>
        </motion.div>

        <motion.div 
          className="image-col"
          initial={{ opacity: 0, x: isEven ? 50 : -50, scale: 0.8 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >
          <motion.img 
            src={item.image} 
            alt={item.title}
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="showcase-img"
          />
        </motion.div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-wrapper">
      <LeopardAnimation />
      
      {/* Cinematic Showcase Section */}
      <section className="showcase-container">
        {showcases.map((item, idx) => (
          <ShowcaseItem key={item.id} item={item} index={idx} />
        ))}
      </section>

      {/* Main Container for Catalogue */}
      <main className="container">
        <section className="product-grid-section">
          <div className="section-header">
            <h2 className="section-title">The "Weightless" Collection</h2>
          </div>
          
          <div className="product-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-badge">{product.colors}</div>
                <div className="product-image-container">
                  <img src={product.image} alt={product.title} className="product-image" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-colorway">{product.colorway}</p>
                </div>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <button className="add-btn" aria-label="Add to cart">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="popular-searches">
            <h3 className="popular-title">Popular Searches</h3>
            <div className="tag-cloud">
              <button className="tag-btn">Basketball Shoes</button>
              <button className="tag-btn">Running Shoes</button>
              <button className="tag-btn">Nitro</button>
              <button className="tag-btn">RCB Jersey</button>
              <button className="tag-btn">BMW Motorsport</button>
              <button className="tag-btn">Suede Sneakers</button>
              <button className="tag-btn">Ferrari Shoes</button>
            </div>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Order Tracking</a></li>
                <li><a href="#">Returns & Exchanges</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>About PUMA</h4>
              <ul>
                <li><a href="#">Company Info</a></li>
                <li><a href="#">HYROX</a></li>
                <li><a href="#">Sustainability</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Connect With Us</h4>
              <div className="social-links">
                <a href="#" className="social-icon" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4s-6.254,0-7.814,0.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.86-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M9.996,15.005l0-6.01l5.418,3.004L9.996,15.005z"/></svg>
                </a>
                <a href="#" className="social-icon" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24,4.557c-0.883,0.392-1.832,0.656-2.828,0.775c1.017-0.609,1.798-1.574,2.165-2.724c-0.951,0.564-2.005,0.974-3.127,1.195 C19.311,2.846,18.025,2.25,16.59,2.25c-2.754,0-4.986,2.232-4.986,4.986c0,0.391,0.044,0.772,0.128,1.138 C7.592,8.16,3.903,6.181,1.444,3.181c-0.428,0.734-0.674,1.589-0.674,2.505c0,1.729,0.88,3.255,2.218,4.148 c-0.807-0.026-1.566-0.247-2.229-0.616c0,0.021,0,0.041,0,0.062c0,2.384,1.696,4.373,3.946,4.825 c-0.418,0.114-0.858,0.174-1.312,0.174c-0.321,0-0.634-0.031-0.938-0.089c0.626,1.954,2.444,3.376,4.598,3.416 c-1.684,1.319-3.806,2.105-6.115,2.105c-0.402,0-0.798-0.024-1.188-0.07c2.179,1.396,4.766,2.21,7.545,2.21 c9.054,0,14.008-7.502,14.008-14.008c0-0.213-0.005-0.425-0.014-0.636C22.501,6.416,23.336,5.545,24,4.557z"/></svg>
                </a>
                <a href="#" className="social-icon" aria-label="Pinterest">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.017,0C5.396,0,0.029,5.367,0.029,11.987c0,5.079,3.158,9.417,7.618,11.162c-0.105-0.949-0.199-2.403,0.041-3.439 c0.219-0.937,1.406-5.957,1.406-5.957s-0.359-0.72-0.359-1.781c0-1.663,0.967-2.911,2.168-2.911c1.024,0,1.518,0.769,1.518,1.688 c0,1.029-0.653,2.567-0.992,3.992c-0.285,1.193,0.6,2.165,1.775,2.165c2.128,0,3.768-2.245,3.768-5.487 c0-2.861-2.063-4.869-5.008-4.869c-3.41,0-5.409,2.562-5.409,5.199c0,1.033,0.394,2.143,0.889,2.741 c0.099,0.12,0.112,0.225,0.085,0.345c-0.09,0.373-0.293,1.199-0.334,1.363c-0.053,0.225-0.172,0.271-0.401,0.165 c-1.495-0.69-2.433-2.878-2.433-4.646c0-3.776,2.748-7.252,7.92-7.252c4.198,0,7.451,2.992,7.451,6.986 c0,4.169-2.625,7.525-6.271,7.525c-1.225,0-2.376-0.638-2.768-1.391l-0.755,2.88c-0.274,1.047-1.018,2.352-1.516,3.149 c1.206,0.367,2.484,0.566,3.805,0.566C18.638,24,24,18.633,24,12.013C24,5.393,18.638,0,12.017,0z"/></svg>
                </a>
                <a href="#" className="social-icon" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,2.163c3.204,0,3.584,0.012,4.85,0.07c3.252,0.148,4.771,1.691,4.919,4.919c0.058,1.265,0.069,1.645,0.069,4.849 c0,3.205-0.012,3.584-0.069,4.849c-0.149,3.225-1.664,4.771-4.919,4.919c-1.266,0.058-1.644,0.07-4.85,0.07 c-3.204,0-3.584-0.012-4.849-0.07c-3.26-0.149-4.771-1.699-4.919-4.92c-0.058-1.265-0.07-1.644-0.07-4.849 c0-3.204,0.012-3.584,0.07-4.849c0.149-3.227,1.664-4.771,4.919-4.919C8.416,2.175,8.796,2.163,12,2.163 M12,0 C8.741,0,8.333,0.014,7.053,0.072C2.695,0.272,0.272,2.69,0.073,7.053C0.014,8.333,0,8.741,0,12c0,3.259,0.014,3.668,0.072,4.948 c0.2,4.358,2.618,6.781,6.98,6.979C8.333,23.986,8.741,24,12,24c3.259,0,3.668-0.014,4.948-0.072 c4.354-0.2,6.782-2.618,6.979-6.98C23.986,15.668,24,15.259,24,12c0-3.259-0.014-3.668-0.072-4.948 c-0.2-4.354-2.617-6.78-6.979-6.979C15.668,0.014,15.259,0,12,0z M12,5.838c-3.403,0-6.162,2.759-6.162,6.162 c0,3.403,2.759,6.162,6.162,6.162c3.403,0,6.162-2.759,6.162-6.162C18.162,8.597,15.403,5.838,12,5.838z M12,15.999 c-2.209,0-4-1.79-4-4s1.791-4,4-4s4,1.791,4,4S14.209,15.999,12,15.999z M18.406,4.155c-0.885,0-1.604,0.718-1.604,1.603 c0,0.884,0.719,1.603,1.604,1.603c0.883,0,1.603-0.719,1.603-1.603C20.009,4.873,19.289,4.155,18.406,4.155z"/></svg>
                </a>
                <a href="#" className="social-icon" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.12,5.32H17V2.14A26.11,26.11,0,0,0,14.26,2C11.54,2,9.68,3.66,9.68,6.7V9.32H6.61v3.56H9.68V22h3.68V12.88h3.06l0.46-3.56H13.36V7.05C13.36,6.02,13.64,5.32,15.12,5.32Z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="bottom-bar">
            <a href="#" className="region-selector">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2V2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              India
            </a>
            
            <div className="legal-links">
              <a href="#">Cookie Settings</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Imprint and Legal Data</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
