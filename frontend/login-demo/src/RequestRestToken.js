import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function RequestResetToken() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");

  // Request token from email
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await fetch("/auth/request-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Reset token sent! Check your email.");
        navigate("/forgotpassword");
      } else {
        setError(data.error || data.message || "Failed to send reset token.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-card">
        {!token ? (
          <>
            <h2 className="forgot-title">Reset Password</h2>
            <p className="forgot-subtitle">
              Enter your email address to receive a password reset link.
            </p>
            <form className="forgot-form" onSubmit={handleSubmit}>
              <label className="forgot-label">Email</label>
              <input
                type="email"
                className="forgot-input"
                placeholder="e.g name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="forgot-button">
                Send Reset Token
              </button>
            </form>
            <div className="button-container" style={{ marginTop: "20px" }}>
              <Link to="/login" className="back-link2">
                Back to Login
              </Link>
            </div>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}
          </>
        ) : null}
      </div>
    </div>
  );
}

export default RequestResetToken;
