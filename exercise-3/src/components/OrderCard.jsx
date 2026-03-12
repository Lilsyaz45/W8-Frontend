import React from "react";

export default function OrderCard({ product, price, quantity, onQuantityChange }) {
  const handleMinus = () => {
    if (quantity > 0) {
      onQuantityChange(quantity - 1);
    }
  };

  const handlePlus = () => {
    onQuantityChange(quantity + 1);
  };

  // Q6: Style for minus button (gray when disabled)
  const minusButtonStyle = {
    backgroundColor: quantity === 0 ? '#bfbfbf' : '#8bc34a'
  };

  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>$ {price}</small>
      </div>

      <div className="order-quantity">
        <div 
          className="order-button" 
          onClick={handleMinus}
          style={minusButtonStyle}
        >
          -
        </div>
        <h4>{quantity}</h4>
        <div className="order-button" onClick={handlePlus}>+</div>
      </div>
    </div>
  );
}

