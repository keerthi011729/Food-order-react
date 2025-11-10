import React from "react";
import "./HomePage.css";

const HomePage = ({ addToCart }) => {
  const scrollToCategories = () => {
    const section = document.getElementById("categories");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOrderClick = (item, price, image) => {
    addToCart({ name: item, price, image });
    alert(`${item} added to cart!`);
  };

  return (
    <div className="home-page">
      {/* ---------- Hero Section ---------- */}
      <section className="hero">
        <div className="hero-content">
          <h1>🍕 Welcome to Foodies Hub</h1>
          <p>Order your favorite food online and get it delivered fresh!</p>
          <button className="order-btn" onClick={scrollToCategories}>
            Explore Dishes
          </button>
        </div>
        <div className="hero-image">
          <img src="/public/assets/Background image.jpg" alt="Delicious Food" />
        </div>
      </section>

      {/* ---------- Advertisements Section ---------- */}
      <section className="app-ad">
        <h2 className="ad-title">🎁 Advisements</h2>
        <div className="app-ad-list">
          {[
            { name: "Burger", img: "/public/assets/burger.jpg" },
            { name: "Pizza", img: "/public/assets/pizza.jpg" },
            { name: "Dessert", img: "/public/assets/dessert.jpg" },
            { name: "Salad Bowl", img: "/public/assets/Salad Bowl Bonanza.jpg" },
            { name: "Pasta", img: "/public/assets/Pasta Perks.jpg" },
            { name: "Bubble Tea", img: "/public/assets/Bubble Tea Treat 1.jpg .jpg" },
          ].map((item, index) => (
            <div key={index} className="app-ad-card">
              <img src={item.img} alt={item.name} className="app-ad-image" />
              <div className="app-ad-text">
                <h3>🔶 Limited Time Offer!</h3>
                <p>
                  Get <strong>20% off</strong> all {item.name} orders this
                  weekend.
                </p>
                <button
                  className="app-ad-button"
                  onClick={() =>
                    handleOrderClick(item.name, "20% Off", item.img)
                  }
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Browse Categories Section ---------- */}
      <section className="categories" id="categories">
        <h2>🍽 Browse Categories</h2>
        <div className="category-list">
          <div className="category-card">
            <img src="/public/assets/pizza.jpg" alt="Pizza" />
            <h3>Pizza</h3>
          </div>
          <div className="category-card">
            <img src="/public/assets/Cheeseburger.jpg" alt="Burgers" />
            <h3>Burgers</h3>
          </div>
          <div className="category-card">
            <img src="/public/assets/Brownie.jpg" alt="Brownie" />
            <h3>Brownie</h3>
          </div>
        </div>
      </section>

      {/* ---------- Today’s Specials Section ---------- */}
      <section className="special">
        <h2>🔥 Today's Specials</h2>
        <p>Hand-picked dishes just for you</p>
        <div className="special-list">
          <div className="special-card">
            <img src="/public/assets/Sandwich.jpg" alt="Sandwich" />
            <h3>Sandwich</h3>
            <p>$12</p>
            <button
              className="app-ad-button"
              onClick={() =>
                handleOrderClick("Sandwich", "$12", "/public/assets/Sandwich.jpg")
              }
            >
              Order Now
            </button>
          </div>
          <div className="special-card">
            <img src="/public/assets/Ice Cream.jpg" alt="Ice Cream" />
            <h3>Ice Cream</h3>
            <p>$5</p>
            <button
              className="app-ad-button"
              onClick={() =>
                handleOrderClick("Ice Cream", "$5", "/public/assets/Ice Cream.jpg")
              }
            >
              Order Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
