import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

import Formulario from "../../components/Formulario/Formulario";
import Tarea from "../../components/Tarea/Tarea";

import toast from "react-hot-toast";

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

    toast.success("Sesión cerrada 👋");

    navigate("/");
  };

  const cargarTareas = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await obtenerTareasApi();

      setTareas(res.data.data || []);

    } catch (err) {

      toast.error("Error cargando tareas");

    } finally {
      setLoading(false);
    }
  };

  const crearTarea = async (texto) => {
    setCreating(true);

    try {

      const res = await crearTareaApi(texto);

      setTareas(prev => [
        ...prev,
        res.data.data
      ]);

      // ✅ TOAST SUCCESS
      toast.success("Tarea creada 🚀");

    } catch (err) {

      toast.error("Error creando tarea");

    } finally {
      setCreating(false);
    }
  };

  const toggleTarea = async (id) => {

    const tarea = tareas.find(t => t.id === id);

    const updated = !tarea.completada;

    // UI optimista
    setTareas(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, completada: updated }
          : t
      )
    );

    try {

      await actualizarTareaApi(id, {
        completada: updated
      });

      // ✅ TOAST SUCCESS
      toast.success(
        updated
          ? "Tarea completada ✅"
          : "Tarea pendiente ⏳"
      );

    } catch (err) {

      // rollback
      setTareas(prev =>
        prev.map(t =>
          t.id === id
            ? { ...t, completada: !updated }
            : t
        )
      );

      toast.error("Error actualizando tarea");
    }
  };

  const eliminarTarea = async (id) => {

    const prevState = tareas;

    // UI optimista
    setTareas(prev =>
      prev.filter(t => t.id !== id)
    );

    try {

      await eliminarTareaApi(id);

      // ✅ TOAST SUCCESS
      toast.success("Tarea eliminada 🗑️");

    } catch (err) {

      // rollback
      setTareas(prevState);

      toast.error("Error eliminando tarea");
    }
  };

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="dashboard-header">

        <h1 className="dashboard-title">
          📝 Mis Tareas
        </h1>

        <div className="header-actions">

          {/* DARK MODE */}
          <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* LOGOUT */}
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

      {/* ERROR VISUAL */}
      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      {/* FORM */}
      <Formulario onCrear={crearTarea} />

      {/* LOADING */}
      {creating && (
        <p className="info-text">
          Creando tarea...
        </p>
      )}

      {loading && (
        <p className="info-text">
          Cargando tareas...
        </p>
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