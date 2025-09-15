import React, { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // TODO: Implement signup logic
    console.log("Signup attempt:", formData);
    alert("Signup functionality will be implemented soon!");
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
        style={{ width: "100%", maxWidth: "500px", margin: "0 1rem" }}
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
            Join Lancing
          </h2>

          <form onSubmit={handleSubmit}>
            {/* User Type Selection */}
            <div className="form-group">
              <label className="form-label">I want to</label>
              <div style={{ display: "flex", gap: "1rem" }}>
                <label
                  style={{
                    flex: 1,
                    padding: "1rem",
                    border:
                      formData.userType === "client"
                        ? "2px solid #667eea"
                        : "2px solid #e2e8f0",
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                    textAlign: "center",
                    background:
                      formData.userType === "client" ? "#edf2f7" : "white",
                  }}
                >
                  <input
                    type="radio"
                    name="userType"
                    value="client"
                    onChange={handleChange}
                    style={{ display: "none" }}
                  />
                  <div style={{ fontWeight: "600", marginBottom: "0.25rem" }}>
                    Hire freelancers
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#718096" }}>
                    Post projects
                  </div>
                </label>

                <label
                  style={{
                    flex: 1,
                    padding: "1rem",
                    border:
                      formData.userType === "freelancer"
                        ? "2px solid #667eea"
                        : "2px solid #e2e8f0",
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                    textAlign: "center",
                    background:
                      formData.userType === "freelancer" ? "#edf2f7" : "white",
                  }}
                >
                  <input
                    type="radio"
                    name="userType"
                    value="freelancer"
                    onChange={handleChange}
                    style={{ display: "none" }}
                  />
                  <div style={{ fontWeight: "600", marginBottom: "0.25rem" }}>
                    Work as freelancer
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#718096" }}>
                    Find projects
                  </div>
                </label>
              </div>
            </div>

            {/* Name Fields */}
            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  className="form-input"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  className="form-input"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="john@example.com"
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
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-input"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "#4a5568",
                  fontSize: "0.9rem",
                }}
              >
                <input
                  type="checkbox"
                  style={{ marginRight: "0.5rem" }}
                  required
                />
                I agree to the{" "}
                <a
                  href="#"
                  style={{
                    color: "#667eea",
                    textDecoration: "none",
                    marginLeft: "0.25rem",
                  }}
                >
                  Terms and Conditions
                </a>
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%", marginBottom: "1rem" }}
            >
              Create Account
            </button>
          </form>

          <div style={{ textAlign: "center", color: "#718096" }}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#667eea",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Sign in here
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
              🚧 Demo Mode: Signup functionality coming soon!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
