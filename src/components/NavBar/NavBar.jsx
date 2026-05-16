import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

import "./Navbar.css";

const Navbar = ({ darkMode, setDarkMode }) => {
  const { logout, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const isLoggedIn = !!token;

  // 🔥 EXTRA: sacar usuario desde JWT (sin tocar backend)
  const getUserFromToken = () => {
    try {
      if (!token) return null;

      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload; // { id, email }
    } catch (e) {
      return null;
    }
  };

  const user = getUserFromToken();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const goToLogin = () => {
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* BRAND */}
      <div className="navbar-brand" onClick={() => navigate("/tareas")}>
        🧠 <span>TaskFlow</span>
      </div>

      {/* LINKS */}
      {isLoggedIn && (
        <div className="navbar-links">
          <button onClick={() => navigate("/tareas")}>
            Dashboard
          </button>
        </div>
      )}

      {/* ACTIONS */}
      <div className="navbar-actions">

        {/* DARK MODE */}
        <button
          className="icon-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* 🔥 USER INFO */}
        {isLoggedIn && user && (
          <div className="navbar-user">
            <div className="navbar-avatar">
              {user.email?.charAt(0).toUpperCase()}
            </div>

            <span className="navbar-email">
              {user.email}
            </span>
          </div>
        )}

        {/* LOGIN / LOGOUT */}
        {isLoggedIn ? (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button className="login-btn" onClick={goToLogin}>
            Login
          </button>
        )}

      </div>
    </nav>
  );
};

export default Navbar;