

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";
import "./Login.css";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [flipped, setFlipped] = useState(true);

  useEffect(() => {
    setTimeout(() => setFlipped(false), 200);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        navigate("/welcome");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Network error");
    }
  };

  return (
    <div className="login-container">
      <div className={`login-form${flipped ? ' rotate-x-180' : ''} animate-fade-in-up`} style={{ transformStyle: 'preserve-3d' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#ff512f', textAlign: 'center' }}>🔐</div>
        <div className="login-title">Login</div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <InputField
            id="username"
            name="username"
            placeholder="Username"
            onChange={handleChange}
            autoComplete="username"
            required
          />
          <label htmlFor="password">Password</label>
          <InputField
            id="password"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            autoComplete="current-password"
            required
          />
          {error && <div style={{ color: '#ff4d4f', marginBottom: '1rem', textAlign: 'center', fontWeight: 600 }}>{error}</div>}
          <Button type="submit">Login</Button>
        </form>
        <a className="login-link" href="/register">Don't have an account? Register</a>
      </div>
    </div>
  );
}
