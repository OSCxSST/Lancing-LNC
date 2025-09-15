import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          textAlign: "center",
          padding: "5rem 0",
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="container">
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: "bold",
              marginBottom: "1.5rem",
              lineHeight: "1.2",
            }}
          >
            🚀 Site Under Development
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              marginBottom: "2rem",
              opacity: "0.9",
              maxWidth: "600px",
              margin: "0 auto 2rem",
            }}
          >
            We're building something amazing! Lancing will be your go-to
            platform for connecting talented freelancers with exciting projects.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/signup"
              className="btn"
              style={{
                background: "white",
                color: "#667eea",
                textDecoration: "none",
                fontSize: "1.1rem",
                padding: "1rem 2rem",
              }}
            >
              Get Early Access
            </Link>
            <Link
              to="/login"
              className="btn"
              style={{
                background: "transparent",
                color: "white",
                border: "2px solid white",
                textDecoration: "none",
                fontSize: "1.1rem",
                padding: "1rem 2rem",
              }}
            >
              Existing User?
            </Link>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section style={{ padding: "4rem 0", background: "white" }}>
        <div className="container">
          <h2
            style={{
              textAlign: "center",
              fontSize: "2.5rem",
              marginBottom: "3rem",
              color: "#2d3748",
            }}
          >
            Coming Soon Features
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2rem",
              marginTop: "3rem",
            }}
          >
            <div className="card" style={{ textAlign: "center" }}>
              <div className="card-body">
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💼</div>
                <h3
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: "1rem",
                    color: "#2d3748",
                  }}
                >
                  Find Projects
                </h3>
                <p style={{ color: "#718096" }}>
                  Browse thousands of exciting projects and find your perfect
                  match
                </p>
              </div>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div className="card-body">
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎯</div>
                <h3
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: "1rem",
                    color: "#2d3748",
                  }}
                >
                  Hire Talent
                </h3>
                <p style={{ color: "#718096" }}>
                  Connect with skilled freelancers ready to bring your ideas to
                  life
                </p>
              </div>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div className="card-body">
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔒</div>
                <h3
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: "1rem",
                    color: "#2d3748",
                  }}
                >
                  Secure Payments
                </h3>
                <p style={{ color: "#718096" }}>
                  Safe and secure payment system with escrow protection
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#2d3748",
          color: "white",
          textAlign: "center",
          padding: "2rem 0",
        }}
      >
        <div className="container">
          <p style={{ opacity: "0.8" }}>
            © 2025 Lancing. All rights reserved. Coming Soon!
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
