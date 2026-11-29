import React, { useState } from "react";
import ProductList from "./ProductList";
import AboutUs from "./AboutUs";
import "./App.css";

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-root">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-overlay">
            <div className="landing-content">
              <div className="landing-hero">
                <h1>Paradise Nursery</h1>
                <p className="landing-tagline">Where Green Meets Serenity</p>
                <button
                  type="button"
                  className="get-started-btn"
                  onClick={handleGetStartedClick}
                >
                  Get Started
                </button>
              </div>
              <div className="landing-about">
                <AboutUs />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ProductList onHomeClick={handleHomeClick} />
      )}
    </div>
  );
}

export default App;

.navbar-logo {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 50%;
}