import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement login logic
    console.log("Login attempt:", formData);
    alert("Login functionality will be implemented soon!");
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        padding: "2rem 0",
      }}
    >
      <div
        className="card"
        style={{ width: "100%", maxWidth: "400px", margin: "0 1rem" }}
      >
        <div className="card-body">
          <h2
            style={{
              textAlign: "center",
              marginBottom: "2rem",
              color: "#2d3748",
              fontSize: "2rem",
            }}
          >
            Welcome Back
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "#4a5568",
                }}
              >
                <input type="checkbox" style={{ marginRight: "0.5rem" }} />
                Remember me
              </label>
              <a
                href="#"
                style={{
                  color: "#667eea",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                }}
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%", marginBottom: "1rem" }}
            >
              Sign In
            </button>
          </form>

          <div style={{ textAlign: "center", color: "#718096" }}>
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{
                color: "#667eea",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Sign up here
            </Link>
          </div>

          {/* Demo Notice */}
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1rem",
              background: "#fed7d7",
              borderRadius: "0.5rem",
              border: "1px solid #feb2b2",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#c53030", margin: 0, fontSize: "0.9rem" }}>
              🚧 Demo Mode: Login functionality coming soon!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
