import { useForm } from "react-hook-form";
import "./Formulario.css";

function Formulario({ onCrear }) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    onCrear(data.texto);
    reset();
  };

  return (
    <form className="formulario" onSubmit={handleSubmit(onSubmit)}>

      <input
        className="formulario-input"
        placeholder="✍️ Nueva tarea..."
        {...register("texto", { required: true })}
      />

      <button className="formulario-button" type="submit">
        ➕ Añadir
      </button>

    </form>
  );
}

export default Formulario;