import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./App.css";

const parseCost = (costStr) => {
  if (typeof costStr === "number") return costStr;
  return parseFloat(String(costStr).replace(/[^0-9.]/g, "")) || 0;
};

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + parseCost(item.cost) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert("Checkout functionality coming soon! Thank you for shopping with Paradise Nursery.");
  };

  const calculateItemSubtotal = (item) =>
    (parseCost(item.cost) * item.quantity).toFixed(2);

  return (
    <div className="cart-container">
      <h2>Shopping Cart ({totalItems} {totalItems === 1 ? "item" : "items"})</h2>
      <h3 className="cart-total">Total Cart Amount: ${totalAmount.toFixed(2)}</h3>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is currently empty.</p>
          <button type="button" className="primary-btn" onClick={onContinueShopping}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.name} className="cart-item-card">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>Unit Price: {item.cost}</p>
                  <p>Subtotal: ${calculateItemSubtotal(item)}</p>
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleRemove(item)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={onContinueShopping}
            >
              Continue Shopping
            </button>
            <button type="button" className="primary-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartItem;