import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import "./css/Auth.css";
import "./css/Animations.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (email === "harshil@gmail.com" && password === "harzz18") {
      const user = {
        name: "Harshil Prajapati",
        email: "harshil@gmail.com",
      };
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("login", "true");
      dispatch({ type: "RESET_CART" });
      navigate("/");
      window.location.reload();
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box animate-scaleIn">
        <h2>Login</h2>
        <p className="auth-subtitle">
          Welcome back! Please login to your account.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

         
          <div className="form-group">
            <label>Password</label>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="auth-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
            background: "#f5f5f5",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          Email: <b>harshil@gmail.com</b>
          <br />
          Password: <b>harzz18</b>
        </div>
      </div>
    </div>
  );
}