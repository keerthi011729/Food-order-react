import React, { useState } from "react";
import { Routes, Route, useParams, useNavigate } from "react-router-dom";
import Cart from "./Components/Cart/Cart";
import Navbar from "./Components/Navbar/Navbar";
import HomePage from "./Pages/HomePage/HomePage";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import DishesPage from "./Pages/DishesPage/DishesPage";
import LoginPage from "./Pages/LoginPage/Login";
// import Dashboard from "./Pages/Dashboard/Dashboard";
// import "./Pages/Dashboard/Dashboard.css";
// import "./Pages/Dashboard/DashboardWrapper";



const FoodOrders = ({ dishes, setDishes }) => {
  const [newProduct, setNewProduct] = useState({
    category: "",
    product: "",
    quantity: "",
    price: "",
  });

  const getImageForProduct = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes("pizza"))
      return "https://cdn-icons-png.flaticon.com/512/3132/3132693.png";
    if (lower.includes("burger"))
      return "https://cdn-icons-png.flaticon.com/512/3075/3075977.png";
    if (lower.includes("juice"))
      return "https://cdn-icons-png.flaticon.com/512/415/415733.png";
    if (lower.includes("coffee"))
      return "https://cdn-icons-png.flaticon.com/512/415/415734.png";
    if (lower.includes("sandwich"))
      return "https://cdn-icons-png.flaticon.com/512/3075/3075970.png";
    return "https://cdn-icons-png.flaticon.com/512/1046/1046784.png"; // default image
  };

  const handleAdd = () => {
    if (!newProduct.category || !newProduct.product) return;


    const productWithImage = {
      ...newProduct,
      image: getImageForProduct(newProduct.product),
    };

    setDishes([...dishes, productWithImage]);
    setNewProduct({ category: "", product: "", quantity: "", price: "" });
  };

  const handleRemove = (index) => {
    const updated = dishes.filter((_, i) => i !== index);
    setDishes(updated);
  };

  return (
    <div className="dashboard-page">
      <h2>🍴 Food Orders Table</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "15px",
        }}
      >
        <thead>
          <tr style={{ background: "#eee" }}>
            <th>Image</th>
            <th>Category</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price ($)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {dishes.map((dish, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #ccc" }}>
              <td>
                <img
                  src={dish.image}
                  alt={dish.product}
                  style={{ width: "50px", height: "50px" }}
                />
              </td>
              <td>{dish.category}</td>
              <td>{dish.product}</td>
              <td>{dish.quantity}</td>
              <td>{dish.price}</td>
              <td>
                <button
                  onClick={() => handleRemove(index)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: "20px" }}>Add New Product</h3>
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Category"
          value={newProduct.category}
          onChange={(e) =>
            setNewProduct({ ...newProduct, category: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Product"
          value={newProduct.product}
          onChange={(e) =>
            setNewProduct({ ...newProduct, product: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Quantity"
          value={newProduct.quantity}
          onChange={(e) =>
            setNewProduct({ ...newProduct, quantity: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />
        <button
          onClick={handleAdd}
          style={{
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            padding: "5px 15px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
};


const Users = () => <div className="dashboard-page">👥 Users Management</div>;
const Reports = () => <div className="dashboard-page">📊 Reports & Analytics</div>;

const App = () => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);


  const [dishes, setDishes] = useState([]);

  const addToCart = (item) => {
    const existing = cart.find((i) => i.name === item.name);
    if (existing) {
      setCart(
        cart.map((i) =>
          i.name === item.name ? { ...i, quantity: (i.quantity || 1) + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const addToWishlist = (item) => {
    setWishlist((prev) =>
      !prev.find((i) => i.id === item.id) ? [...prev, item] : prev
    );
  };

  const DishesWrapper = () => {
    const { category } = useParams();
    return (
      <DishesPage
        category={category}
        dishes={dishes}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />
    );
  };

  const DashboardWrapper = () => {
    const navigate = useNavigate();
    const [activePage, setActivePage] = useState("FoodOrders");

    const handleLogout = () => {
      setIsAuthenticated(false);
      navigate("/login");
    };

    const renderPage = () => {
      switch (activePage) {
        case "FoodOrders":
          return <FoodOrders dishes={dishes} setDishes={setDishes} />;
        case "Users":
          return <Users />;
        case "Reports":
          return <Reports />;
        default:
          return <FoodOrders dishes={dishes} setDishes={setDishes} />;
      }
    };

    return (
      <div
        className="dashboard-container"
        style={{ display: "flex", minHeight: "100vh" }}
      >

        <div
          className="sidebar"
          style={{
            width: "220px",
            background: "#1e1e2f",
            color: "#fff",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h3 style={{ marginBottom: "20px", color: "#ffb400" }}>
              Admin Panel
            </h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li
                onClick={() => setActivePage("FoodOrders")}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  background:
                    activePage === "FoodOrders" ? "#333" : "transparent",
                }}
              >
                🍔 Food Orders
              </li>
              <li
                onClick={() => setActivePage("Users")}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  background:
                    activePage === "Users" ? "#333" : "transparent",
                }}
              >
                👥 Users
              </li>
              <li
                onClick={() => setActivePage("Reports")}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  background:
                    activePage === "Reports" ? "#333" : "transparent",
                }}
              >
                📊 Reports
              </li>
            </ul>
          </div>

          <button
            onClick={handleLogout}
            style={{
              marginTop: "20px",
              background: "#ff4d4d",
              border: "none",
              color: "#fff",
              padding: "10px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            🚪 Logout
          </button>
        </div>

        <div className="dashboard-content" style={{ flex: 1, padding: "20px" }}>
          {renderPage()}
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        setIsAuthenticated={setIsAuthenticated}
      />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage addToCart={addToCart} addToWishlist={addToWishlist} />
          }
        />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />
        <Route path="/dishes/:category" element={<DishesWrapper />} />
        <Route
          path="/login"
          element={<LoginPage setIsAuthenticated={setIsAuthenticated} />}
        />
        <Route
          path="/dashboard/*"
          element={
            isAuthenticated ? (
              <DashboardWrapper />
            ) : (
              <LoginPage setIsAuthenticated={setIsAuthenticated} />
            )
          }
        />
      </Routes>
    </div>
  );
};

export default App;
