import "./Tarea.css";

function Tarea({ tarea, onToggle, onDelete }) {
  return (
    <div className={`tarea ${tarea.completada ? "completada" : ""}`}>

      <div className="tarea-content">

        <h3
          className="tarea-texto"
          onClick={() => onToggle(tarea.id)}
        >
          {tarea.texto}
        </h3>

        <p className="tarea-estado">
          {tarea.completada ? "✅ Completada" : "❌ Pendiente"}
        </p>

      </div>

      <button
        className="tarea-delete"
        onClick={() => onDelete(tarea.id)}
      >
        🗑️
      </button>

    </div>
  );
}

export default Tarea;