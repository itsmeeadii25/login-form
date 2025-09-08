


import { useState, useEffect } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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
    setSuccess("");
    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccess("Registration successful! You can now log in.");
        setForm({ fullName: "", email: "", phone: "", username: "", password: "" });
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("Network error");
    }
  };

  return (
    <div className="register-container">
      <div className={`register-form${flipped ? ' rotate-x-180' : ''} animate-fade-in-up`} style={{ transformStyle: 'preserve-3d' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#43cea2', textAlign: 'center' }}>📝</div>
        <div className="register-title">Register</div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="fullName">Full Name</label>
          <InputField
            id="fullName"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            required
          />
          <label htmlFor="email">Email</label>
          <InputField
            id="email"
            name="email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <label htmlFor="phone">Phone</label>
          <InputField
            id="phone"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <label htmlFor="username">Username</label>
          <InputField
            id="username"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <label htmlFor="password">Password</label>
          <InputField
            id="password"
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          {error && <div style={{ color: '#ff4d4f', marginBottom: '1rem', textAlign: 'center', fontWeight: 600 }}>{error}</div>}
          {success && <div style={{ color: '#43cea2', marginBottom: '1rem', textAlign: 'center', fontWeight: 600 }}>{success}</div>}
          <Button type="submit">Register</Button>
        </form>
        <a className="register-link" href="/login">Already have an account? Login</a>
      </div>
    </div>
  );
}
