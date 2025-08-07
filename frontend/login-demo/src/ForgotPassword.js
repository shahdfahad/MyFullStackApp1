import React, { useState } from "react";
import "./ForgotPassword.css";
import { Link, useLocation, } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function ForgotPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialToken = location.state?.token || "";

  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    console.log("Submitting reset with:", { token, password });

    try {
      const res = await fetch('/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();
      if (res.ok) {
        navigate('/login', { state: { setMessage:'Password reset successfully.' } });
      } else {
        setError(data.error || data.message || 'Something went wrong.');
      }
    } catch (err) {
      console.error('Forgot Password Error:', err);
      setError('Unable to reset password. Please try again later.');
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-card">
        <h2 className="forgot-title">Forgot Your Password?</h2>
        <p className="forgot-subtitle">
          Please enter the reset token and your new password below.
        </p>
        <form className="forgot-form" onSubmit={handleSubmit}>
          <label className="forgot-label">Reset Token</label>
          <input
            type="text"
            className="forgot-input"
            placeholder="Enter your reset token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
          />

          <label className="forgot-label">New Password</label>
          <input
            type="password"
            className="forgot-input"
            placeholder="Enter your new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="forgot-button">
            Reset Password
          </button>
        </form>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        <p>
          <Link to="/reset-password" className="back-link">Back </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
