import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/tareas",
});

// Interceptor JWT seguro
api.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }

  return config;
});

// GET todas las tareas
export const obtenerTareasApi = () => {
  return api.get("/");
};

// POST crear tarea
export const crearTareaApi = (texto) => {
  return api.post("/", { texto });
};

// PUT actualizar tarea
export const actualizarTareaApi = (id, data) => {
  return api.put(`/${id}`, data);
};

// DELETE eliminar tarea
export const eliminarTareaApi = (id) => {
  return api.delete(`/${id}`);
};