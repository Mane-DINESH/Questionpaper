import React, { useState } from "react";
import SecureQuestionPaper from "./SecureQuestionPaper";
import AdminDashboard from "./AdminDashboard";
import "../css/SecureQuestionPaper.css";

const App = () => {
  const [userEmail, setUserEmail] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogin = (email, password) => {
    setUserEmail(email);

    // Admin check
    if (email === "admin@gmail.com" && password === "admin@123") {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }

    setLoggedIn(true);
  };

  return (
    <div>
      {!loggedIn ? (
        <LoginPage onLogin={handleLogin} />
      ) : isAdmin ? (
        <AdminDashboard /> // Admin side
      ) : (
        <SecureQuestionPaper userEmail={userEmail} /> // User side
      )}
    </div>
  );
};

export default App;

// --- Login Page ---
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Please enter email and password!");
    onLogin(email, password);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Please login to continue</p>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
            required
          />
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>

   
    </div>
  );
};
