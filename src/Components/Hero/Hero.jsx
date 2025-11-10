// Hero.jsx
import React from "react";
import hero_img from "../../assets/indian food.png"; 
import "./Hero.css";

const Hero = () => {
  const scrollToDishes = () => {
    const element = document.getElementById("dishes-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="hero_container">
        <div className="hero_content">
          <h1>DINNER</h1>
          <p>Order your favorite Indian food online and get it delivered hot and fresh!</p>
          <button className="explore_btn" onClick={scrollToDishes}>Explore Dishes</button>
        </div>
        <div className="hero_right">
          <img src={hero_img} alt="Indian Food" className="hero_img" />
        </div>
      </div>

      {/* Dishes Section */}
      <section id="dishes-section" className="dishes_section">
        <h2>Our Featured Dishes</h2>
        <div className="dishes_grid">
          <div className="dish_card">
            <img src="https://example.com/dish1.jpg" alt="Dish 1" />
            <h3>Spicy Chicken Curry</h3>
            <p>A fiery delight with authentic spices.</p>
          </div>
          <div className="dish_card">
            <img src="https://example.com/dish2.jpg" alt="Dish 2" />
            <h3>Paneer Butter Masala</h3>
            <p>Creamy and delicious cottage cheese curry.</p>
          </div>
          <div className="dish_card">
            <img src="https://example.com/dish3.jpg" alt="Dish 3" />
            <h3>Vegetable Biryani</h3>
            <p>Fragrant rice with fresh mixed vegetables.</p>
          </div>
          {/* Add more dishes as needed */}
        </div>
      </section>
    </>
  );
};

export default Hero;

