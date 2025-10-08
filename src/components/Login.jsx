import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Simulate authentication (replace with actual API call)
    const isAuthenticated = true;

    if (isAuthenticated) {
      localStorage.setItem("token", "your-auth-token");
      setIsLoggedIn(true);
      navigate("/"); // Redirect to Home Page
    } else {
      alert("Login failed!");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <div className="auth-footer">
        Don't have an account? <a href="/register">Register</a>
      </div>
    </div>
  );
};

export default Login;
