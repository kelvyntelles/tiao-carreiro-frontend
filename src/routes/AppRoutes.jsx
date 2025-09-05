import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthLayout from "../layouts/Auth/index.jsx";

import Home from "../pages/public/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register/index.jsx";
import { AuthProvider } from "../contexts/AuthContext.jsx";
import MusicasAvaliadas from "../pages/painel/MusicasAvaliadas/index.jsx";
import PainelLayout from "../layouts/Painel/index.jsx";
import MusicasNaoAvaliadas from "../pages/painel/MusicasNaoAvaliadas/index.jsx";
import CriarNovaMusica from "../pages/painel/CriarNovaMusica/index.jsx";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rotas públicas */}
          <Route path="/" element={<Home />} />

          {/* Rotas de autenticação */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Rotas privadas */}
          <Route element={<PainelLayout />}>
            <Route path="/painel/musicas-avaliadas" element={<MusicasAvaliadas />} />
            <Route path="/painel/musicas-nao-avaliadas" element={<MusicasNaoAvaliadas />} />
            <Route path="/painel/nova-musica" element={<CriarNovaMusica />} />
          </Route>

          {/* 404 - página não encontrada */}
          <Route path="*" element={<h1>Página não encontrada</h1>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
