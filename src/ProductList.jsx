import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
          description: "Produces oxygen at night, improving air quality.",
          cost: "$15",
        },
        {
          name: "Spider Plant",
          image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
          description: "Filters formaldehyde and xylene from the air.",
          cost: "$12",
        },
        {
          name: "Peace Lily",
          image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
          description: "Removes mold spores and purifies indoor air.",
          cost: "$18",
        },
      ],
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        {
          name: "Lavender",
          image: "https://cdn.pixabay.com/photo/2018/07/20/13/52/lavender-3550702_1280.jpg",
          description: "Calming fragrance with silvery-green leaves and purple flowers.",
          cost: "$20",
        },
        {
          name: "Jasmine",
          image: "https://cdn.pixabay.com/photo/2017/05/12/08/29/jasmine-2306471_1280.jpg",
          description: "Sweet-scented blossoms ideal for bright windows or patios.",
          cost: "$18",
        },
        {
          name: "Rosemary",
          image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
          description: "Pine-like aroma great for cooking and sunny spots.",
          cost: "$14",
        },
      ],
    },
    {
      category: "Low Maintenance Succulents",
      plants: [
        {
          name: "Aloe Vera",
          image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
          description: "Soothing gel inside fleshy leaves; needs minimal watering.",
          cost: "$14",
        },
        {
          name: "Jade Plant",
          image: "https://cdn.pixabay.com/photo/2020/03/22/16/18/crassula-ovata-4957671_1280.jpg",
          description: "Classic woody succulent symbolizing good fortune and longevity.",
          cost: "$16",
        },
        {
          name: "Echeveria",
          image: "https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg",
          description: "Rosette-shaped succulent that loves bright light and well-drained soil.",
          cost: "$11",
        },
      ],
    },
  ];

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isAddedToCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div className="product-page">
      <nav className="navbar">
        <div className="navbar-brand" onClick={onHomeClick}>
	  <img
            src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
            alt="Paradise Nursery Logo"
            className="navbar-logo"
            style={{
              width: "48px",
              height: "48px",
              objectFit: "cover",
              borderRadius: "50%",
              flexShrink: 0,
            }}
          />
          <div>
            <h3>Paradise Nursery</h3>
            <span>Where Green Meets Serenity</span>
          </div>
        </div>

        <div className="navbar-links">
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => setShowCart(false)}
          >
            Plants
          </button>

          <button
            type="button"
            className="cart-icon-btn"
            onClick={() => setShowCart(true)}
            aria-label="View Shopping Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              height="36"
              width="36"
            >
              <circle cx="80" cy="216" r="12" fill="#ffffff" />
              <circle cx="184" cy="216" r="12" fill="#ffffff" />
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="#ffffff"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
            </svg>
            <span className="cart-badge">{totalQuantity}</span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid-container">
          {plantsArray.map((section, idx) => (
            <div key={idx} className="category-section">
              <h2 className="category-title">{section.category}</h2>
              <div className="product-grid">
                {section.plants.map((plant, plantIdx) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div key={plantIdx} className="product-card">
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="product-image"
                      />
                      <h3 className="product-name">{plant.name}</h3>
                      <p className="product-price">{plant.cost}</p>
                      <p className="product-description">{plant.description}</p>
                      <button
                        type="button"
                        className={`add-to-cart-btn ${added ? "added" : ""}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                      >
                        {added ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;