import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

import Formulario from "../../components/Formulario/Formulario";
import Tarea from "../../components/Tarea/Tarea";

import {
  obtenerTareasApi,
  crearTareaApi,
  actualizarTareaApi,
  eliminarTareaApi,
} from "../../services/tareasApi";

import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

const Dashboard = ({ darkMode, setDarkMode }) => {

  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const [tareas, setTareas] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    cargarTareas();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const cargarTareas = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await obtenerTareasApi();
      setTareas(res.data.data || []);
    } catch (err) {
      setError("Error cargando tareas");
    } finally {
      setLoading(false);
    }
  };

  const crearTarea = async (texto) => {
    setCreating(true);

    try {
      const res = await crearTareaApi(texto);
      setTareas(prev => [...prev, res.data.data]);
    } catch (err) {
      setError("Error creando tarea");
    } finally {
      setCreating(false);
    }
  };

  const toggleTarea = async (id) => {
    const tarea = tareas.find(t => t.id === id);
    const updated = !tarea.completada;

    setTareas(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completada: updated } : t
      )
    );

    try {
      await actualizarTareaApi(id, { completada: updated });
    } catch (err) {
      setTareas(prev =>
        prev.map(t =>
          t.id === id ? { ...t, completada: !updated } : t
        )
      );
      setError("Error actualizando tarea");
    }
  };

  const eliminarTarea = async (id) => {
    const prevState = tareas;

    setTareas(prev => prev.filter(t => t.id !== id));

    try {
      await eliminarTareaApi(id);
    } catch (err) {
      setTareas(prevState);
      setError("Error eliminando tarea");
    }
  };

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="dashboard-header">

        <h1 className="dashboard-title">📝 Mis Tareas</h1>

        <div className="header-actions">

          {/* DARK MODE */}
          <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* LOGOUT */}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>

        </div>

      </div>

      {/* ERROR */}
      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      {/* FORM */}
      <Formulario onCrear={crearTarea} />

      {/* LOADING */}
      {creating && (
        <p className="info-text">Creando tarea...</p>
      )}

      {loading && (
        <p className="info-text">Cargando tareas...</p>
      )}

      {/* EMPTY */}
      {!loading && tareas.length === 0 && (
        <p className="empty-text">
          No tienes tareas todavía 📝
        </p>
      )}

      {/* LIST */}
      <div className="tareas-list">
        {tareas.map(t => (
          <Tarea
            key={t.id}
            tarea={t}
            onToggle={toggleTarea}
            onDelete={eliminarTarea}
          />
        ))}
      </div>

    </div>
  );
};

export default Dashboard;