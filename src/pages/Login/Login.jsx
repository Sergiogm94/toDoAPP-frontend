import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { AuthContext } from "../../context/AuthContext";
import { loginApi } from "../../services/authApi";

import "./Login.css";

const Login = () => {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (data) => {

    try {

      const res = await loginApi(
        data.email,
        data.password
      );

      const token = res.data.token;

      // guardar auth global
      login(token);

      // ✅ TOAST SUCCESS
      toast.success("Bienvenido 🚀");

      // redirect
      navigate("/tareas");

    } catch (error) {

      console.log("Error login:", error);

      // ✅ TOAST ERROR
      toast.error("Credenciales incorrectas");

    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1 className="login-title">
          🔐 Login
        </h1>

        <form
          className="login-form"
          onSubmit={handleSubmit(onSubmit)}
        >

          {/* EMAIL */}
          <input
            className="login-input"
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
            className="login-input"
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
            className="login-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Entrando..."
              : "Entrar"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;