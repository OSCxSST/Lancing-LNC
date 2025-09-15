import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header
      style={{
        background: "white",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "70px",
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <h1
            className="gradient-text"
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              margin: 0,
            }}
          >
            Lancing
          </h1>
        </Link>

        <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link
            to="/"
            style={{
              textDecoration: "none",
              color: "#4a5568",
              fontWeight: "500",
              padding: "0.5rem 1rem",
            }}
          >
            Home
          </Link>
          <Link
            to="/login"
            className="btn btn-secondary"
            style={{
              textDecoration: "none",
              fontSize: "0.9rem",
              padding: "0.5rem 1rem",
            }}
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="btn btn-primary"
            style={{
              textDecoration: "none",
              fontSize: "0.9rem",
              padding: "0.5rem 1rem",
            }}
          >
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
