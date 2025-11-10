import React, { useState } from "react";
import "./DishesPage.css";

const dishesData = {
  drinks: [
    { name: "Coca Cola", price: "$3", image: "/public/assets/Coca Cola.jpg" },
    { name: "Orange Juice", price: "$4", image: "/public/assets/Orange Juice.jpg" },
    { name: "Lemonade", price: "$3", image: "/public/assets/Lemonade.jpg" },
    { name: "Cold Coffee", price: "$5", image: "/public/assets/Cold Coffee.jpg" },
    { name: "Green Tea", price: "$2", image: "/public/assets/Green Tea.jpg" },
    { name: "Rose Milk", price: "$2", image: "/public/assets/Rose Milk.jpg" },
  ],
  indianVeg: [
    { name: "Paneer Butter Masala", price: "$8", image: "/public/assets/Paneer Butter Masala.jpg" },
    { name: "Veg Biryani", price: "$7", image: "/public/assets/Veg Biryan.jpg" },
    { name: "Chole Bhature", price: "$6", image: "/public/assets/Chole Bhature.jpg" },
    { name: "Aloo Gobi", price: "$5", image: "/public/assets/Aloo Gobi.jpg" },
    { name: "Dal Tadka", price: "$5", image: "/public/assets/Dal Tadka.jpg" },
    { name: "Veg Pulao", price: "$6", image: "/public/assets/Veg Pulao.jpg" },
  ],
  asianVeg: [
    { name: "Veg Fried Rice", price: "$7", image: "/public/assets/Veg Fried Rice.jpg" },
    { name: "Veg Manchurian", price: "$8", image: "/public/assets/Veg Manchurian.jpg" },
    { name: "Spring Rolls", price: "$6", image: "/public/assets/Spring Rolls.jpg" },
    { name: "Tofu Stir Fry", price: "$9", image: "/public/assets/Tofu Stir Fry.jpg" },
    { name: "Thai Green Curry", price: "$10", image: "/public/assets/Thai Green Curry.jpg" },
    { name: "Sweet & Sour Veggies", price: "$11", image: "/public/assets/Sweet & Sour Veggies.jpg" },
  ],
  mumbai: {
    snacks: [
      { name: "Vada Pav", price: "$2", image: "/public/assets/Vada Pav.jpg" },
      { name: "Pav Bhaji", price: "$4", image: "/public/assets/Pav Bhaji.jpg" },
      { name: "Bombay Sandwich", price: "$3", image: "/public/assets/Bombay Sandwich.jpg" },
      { name: "Batata Vada", price: "$2", image: "/public/assets/Batata Vada.jpg" },
      { name: "Misal Pav", price: "$3", image: "/public/assets/Misal Pav.jpg" },
      { name: "Ragda Pattice", price: "$3", image: "/public/assets/Ragda Pattice.jpg" },
      { name: "Frankie / Kathi Roll (Mumbai-style)", price: "$4", image: "/public/assets/Frankie  Kathi Roll.jpg" },
    ],
    mainDishes: [
      { name: "Veg Biryani (Bombay-style)", price: "$7", image: "/public/assets/Veg Biryani (Bombay-style).jpg" },
      { name: "Paneer Bhurji", price: "$6", image: "/public/assets/Paneer Bhurji.jpg" },
      { name: "Chole (Bombay Masala style)", price: "$6", image: "/public/assets/Chole (Bombay Masala style).jpg" },
      { name: "Mumbai-style Vegetable Pulao", price: "$6", image: "/public/assets/Mumbai-style Vegetable Pulao.jpg" },
    ],
    desserts: [
      { name: "Modak (sweet steamed dumpling)", price: "$3", image: "/public/assets/Modak (sweet steamed dumpling).jpg" },
      { name: "Shrikhand", price: "$4", image: "/public/assets/Shrikhand.jpg" },
    ],
  },
};

// --------------------------------------
// 🔥 Integrated with Dashboard dynamic data
// --------------------------------------
function DishesPage({ addToCart, dishes = [] }) {
  const [popupMsg, setPopupMsg] = useState("");

  // Add to Cart using central App cart
  const handleAddToCart = (dish) => {
    addToCart(dish);
    showPopup(`${dish.name} added to Cart!`);
  };

  // Popup message handler
  const showPopup = (msg) => {
    setPopupMsg(msg);
    setTimeout(() => setPopupMsg(""), 2000);
  };

  // Render category
  const renderCategory = (title, data, customClass = "") => (
    <>
      <h3 className={`category-title ${customClass}`}>{title}</h3>
      <div className="dish-row">
        {data.map((dish, index) => (
          <div className="dish-card" key={index}>
            <img src={dish.image} alt={dish.name} className="dish-image" />
            <div className="dish-info">
              <h3>{dish.name}</h3>
              <p>{dish.price}</p>
              <button className="add-btn" onClick={() => handleAddToCart(dish)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <section className="dishes-section">
      {/* Popup message */}
      {popupMsg && <div className="popup-msg">{popupMsg}</div>}

      <h2>🍽️ Our Dishes</h2>

      {/* 🔥 Display dynamic dishes from Dashboard */}
      {dishes.length > 0 && (
        <>
          <h3 className="category-title">🆕 NEWLY ADDED PRODUCTS</h3>
          <div className="dish-row">
            {dishes.map((dish, index) => (
              <div className="dish-card" key={index}>
                <div className="dish-info">
                  <h3>{dish.product}</h3>
                  <p>Category: {dish.category}</p>
                  <p>Quantity: {dish.quantity}</p>
                  <p>Price: ${dish.price}</p>
                  <button
                    className="add-btn"
                    onClick={() =>
                      handleAddToCart({
                        name: dish.product,
                        price: `$${dish.price}`,
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 🔥 Keep your existing static categories */}
      {renderCategory("DRINKS", dishesData.drinks)}
      {renderCategory("INDIAN VEG DISHES", dishesData.indianVeg)}
      {renderCategory("ASIAN VEG DISHES", dishesData.asianVeg)}
      {renderCategory(
        "MUMBAI STYLE - SNACKS & STREET FOOD",
        dishesData.mumbai.snacks,
        "mumbai"
      )}
      {renderCategory(
        "MUMBAI STYLE - MAIN DISHES",
        dishesData.mumbai.mainDishes,
        "mumbai"
      )}
      {renderCategory(
        "MUMBAI STYLE - DESSERTS",
        dishesData.mumbai.desserts,
        "mumbai"
      )}
    </section>
  );
}

export default DishesPage;
