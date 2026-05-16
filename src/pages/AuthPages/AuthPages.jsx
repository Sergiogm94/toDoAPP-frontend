import { useState } from "react";

import Login from "../Login/Login";
import Register from "../Register/Register";

import "./AuthPage.css";

const AuthPage = ({ darkMode, setDarkMode }) => {

  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-container">

      <div className="auth-card">

        {/* 🔥 HEADER PRO */}
        <div className="auth-topbar">

          <div className="auth-brand">

            <div className="auth-logo">
              🧠
            </div>

            <div>
              <h1 className="auth-appname">
                TaskFlow
              </h1>

              <p className="auth-subtitle">
                Organiza tus tareas como un pro
              </p>
            </div>

          </div>

          {/* DARK MODE */}
          <button
            className="dark-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </div>

        {/* 🔥 TOGGLE ANIMADO (iOS STYLE) */}
        <div className="auth-toggle">

          <div className={`auth-slider ${isLogin ? "left" : "right"}`}></div>

          <button
            onClick={() => setIsLogin(true)}
            className="auth-toggle-btn"
          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className="auth-toggle-btn"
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