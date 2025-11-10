import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { title: "Home", path: "/" },
    { title: "Dashboard", path: "/dashboard" },
    { title: "Dishes", path: "/dishes" },  // works for /dishes/:category
    { title: "Cart", path: "/cart" },
    { title: "Login", path: "/login" },
  ];

  // Determine active menu by checking if location pathname matches or starts with a menu path
  const active = menuItems.find(item => 
    item.path === "/" 
      ? location.pathname === "/" 
      : location.pathname.startsWith(item.path)
  )?.title || "Home";

  return (
    <nav
      style={{
        minWidth: 220,
        backgroundColor: "#ff7f2a",
        height: "100vh",
        color: "white",
        paddingTop: 24,
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: 24 }}>
        Main Menu:
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {menuItems.map(({ title, path }) => (
          <li
            key={title}
            style={{
              padding: "12px 24px",
              cursor: "pointer",
              backgroundColor: active === title ? "#e66d00" : "transparent",
              borderRadius: 8,
              marginBottom: 4,
            }}
          >
            <Link to={path} style={{ color: "white", textDecoration: "none", display: "block" }}>
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;
