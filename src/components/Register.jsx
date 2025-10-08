import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";

const Register = ({ setIsLoggedIn }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/register"; // adjust if backend uses a different path

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please provide email and password.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data?.message || "Registration failed");
        setLoading(false);
        return;
      }
      // expect backend to return a token
      if (data.token) {
        localStorage.setItem("token", data.token);
        setIsLoggedIn?.(true);
        navigate("/"); // or where you want to redirect
      } else {
        alert("Registered successfully. Please log in.");
        navigate("/login");
      }
    } catch (err) {
      console.error("Register error:", err);
      alert("Network error. Check the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-center-wrapper">
      <div className="auth-container">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
        <div className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
