import { useState } from "react";

import Login from "../Login/Login";
import Register from "../Register/Register";

import "./AuthPage.css";

const AuthPage = ({ darkMode, setDarkMode }) => {

  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-container">

      <div className="auth-card">

        {/* HEADER */}
        <div className="auth-header">

          <h1 className="auth-title">🔐 Bienvenido</h1>

          {/* DARK MODE TOGGLE */}
          <button
            className="dark-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </div>

        {/* TOGGLE LOGIN / REGISTER */}
        <div className="auth-toggle">

          <button
            onClick={() => setIsLogin(true)}
            className={`auth-toggle-btn ${isLogin ? "active" : ""}`}
          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`auth-toggle-btn ${!isLogin ? "active" : ""}`}
          >
            Register
          </button>

        </div>

        {/* FORM */}
        <div className="auth-form">
          {isLogin ? <Login /> : <Register />}
        </div>

      </div>

    </div>
  );
};

export default AuthPage;