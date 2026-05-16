import AuthPage from "./pages/AuthPages/AuthPages";
import Dashboard from "./pages/Dashboard/Dashboard";
import PrivateRoute from "./routes/PrivateRoute";
import {useState, useEffect} from "react";
import { Routes, Route } from "react-router-dom";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);
  return (
    <Routes>

      {/* auth unificado */}
      <Route path="/" element={<AuthPage darkMode={darkMode}
        setDarkMode={setDarkMode} />} />

      {/* protegido */}
      <Route
        path="/tareas"
        element={
          <PrivateRoute>
            <Dashboard darkMode={darkMode}
              setDarkMode={setDarkMode}/>
          </PrivateRoute>
        }
      />

    </Routes>
  );
}

export default App;