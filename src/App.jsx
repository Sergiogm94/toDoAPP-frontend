import AuthPage from "./pages/AuthPages/AuthPages";
import Dashboard from "./pages/Dashboard/Dashboard";
import PrivateRoute from "./routes/PrivateRoute";
import {useState, useEffect} from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar/NavBar";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);
  return (

     <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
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
    </>
  );
}

export default App;