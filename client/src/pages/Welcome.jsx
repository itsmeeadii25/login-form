


import { useEffect, useState } from "react";
import "./Welcome.css";

export default function Welcome() {
  const [username, setUsername] = useState(localStorage.getItem("username"));

  useEffect(() => {
    if (!username) {
      const token = localStorage.getItem("token");
      if (token) {
        fetch("http://localhost:5000/welcome", {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.username) {
              setUsername(data.username);
              localStorage.setItem("username", data.username);
            }
          });
      }
    }
  }, [username]);

  return (
    <div className="welcome-container">
      <div className="welcome-box animate-fade-in-up">
        <div className="welcome-title">🎉 Welcome, {username || "User"}!</div>
        <div className="welcome-message">You are successfully logged in 🚀</div>
        <button onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}>
          Logout
        </button>
      </div>
    </div>
  );
}
