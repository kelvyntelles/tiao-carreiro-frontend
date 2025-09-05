import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getTopMusicas = () => api.get("/videos/top");

export const getMusicasPendenteValidacao = (token) =>
  api.get("/videos/pendente-validacao", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
});

export const getMusicasAvaliadas = (token) =>
  api.get("/videos/validados", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
});

export const validarOrInvalidarMusica = (musicaId, token) =>
  api.put(`/videos/${musicaId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
});

export const criarMusica = (data, token) =>
  api.post("/videos", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
});

export const deletarMusicaById = (musicaId, token) =>
  api.delete(`/videos/${musicaId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
});

export const getOutrasMusicas = (page = 1) =>
  api.get("/videos", { params: { page } });
export const enviarSugestaoMusica = (data) => api.post("/videos/sugerir", data);

export const loginUser = (credentials) => api.post("/login", credentials);

export const registerUser = (nome, email, senha) => api.post("/register", {
  name: nome,
  email: email,
  password: senha
});

const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export default api;
