import React, { useState, useEffect } from "react";
import "./Cart.css";

const Cart = ({ cart: initialCart }) => {
  // Add quantity to each item
  const [cart, setCart] = useState(
    initialCart.map((item) => ({ ...item, quantity: 1 }))
  );
  const [totalPrice, setTotalPrice] = useState(0);

  // Calculate total whenever cart changes
  useEffect(() => {
    const total = cart.reduce(
      (acc, item) => acc + parseFloat(item.price.replace("$", "")) * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cart]);

  const handleAdd = (index) => {
    const newCart = [...cart];
    newCart[index].quantity += 1;
    setCart(newCart);
  };

  const handleRemove = (index) => {
    const newCart = [...cart];
    if (newCart[index].quantity > 1) {
      newCart[index].quantity -= 1;
    } else {
      newCart.splice(index, 1); // Remove item if quantity reaches 0
    }
    setCart(newCart);
  };

  return (
    <div className="cart-page">
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty!</p>
      ) : (
        <>
          <div className="cart-grid">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img
                  src={item.image || "/src/assets/placeholder.jpg"}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.price}</p>
                  {/* Quantity controls */}
                  <div className="quantity-buttons">
                    <button onClick={() => handleRemove(index)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleAdd(index)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <h3 className="total-price">Total: ${totalPrice.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
};

export default Cart;
