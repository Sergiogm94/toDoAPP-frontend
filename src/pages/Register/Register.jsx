import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { registerApi } from "../../services/authApi";
import { AuthContext } from "../../context/AuthContext";

import "./Register.css";

const Register = () => {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (data) => {

    try {

      const res = await registerApi(
        data.nombre,
        data.email,
        data.password
      );

      const token = res.data.token;

      // guardar auth
      login(token);

      // ✅ TOAST SUCCESS
      toast.success("Cuenta creada 🎉");

      // redirect
      navigate("/tareas");

    } catch (error) {

      console.log("Error registro:", error);

      // ✅ TOAST ERROR
      toast.error("Error creando cuenta");

    }
  };

  return (
    <div className="register-container">

      <div className="register-card">

        <h1 className="register-title">
          📝 Crear cuenta
        </h1>

        <form
          className="register-form"
          onSubmit={handleSubmit(onSubmit)}
        >

          {/* NOMBRE */}
          <input
            className="register-input"
            placeholder="Nombre"
            {...register("nombre", {
              required: "El nombre es obligatorio"
            })}
          />

          {errors.nombre && (
            <p className="error-text">
              {errors.nombre.message}
            </p>
          )}

          {/* EMAIL */}
          <input
            className="register-input"
            placeholder="Email"
            {...register("email", {
              required: "El email es obligatorio"
            })}
          />

          {errors.email && (
            <p className="error-text">
              {errors.email.message}
            </p>
          )}

          {/* PASSWORD */}
          <input
            className="register-input"
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "La contraseña es obligatoria",
              minLength: {
                value: 6,
                message: "Mínimo 6 caracteres"
              }
            })}
          />

          {errors.password && (
            <p className="error-text">
              {errors.password.message}
            </p>
          )}

          {/* BUTTON */}
          <button
            className="register-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Creando cuenta..."
              : "Crear cuenta"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default Register;