import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SidebarAdmin = () => {
  const [mostrarOcultas, setMostrarOcultas] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Função para obter página ativa com base no pathname
  const getActivePage = () => {
  if (
    location.pathname.startsWith("/gestao-utilizadores") ||
    location.pathname.startsWith("/verPerfil") ||
    location.pathname.startsWith("/editarPerfil") ||
    location.pathname.startsWith("/verAluno") ||
    location.pathname.startsWith("/verEmpresa") ||
    location.pathname.startsWith("/verGestor")
  ) return "gestao-utilizadores";

  if (location.pathname.startsWith("/gestao-empresas")) return "gestao-empresas";
  if (location.pathname.startsWith("/gestao-gestores")) return "gestao-gestores";
  if (location.pathname.startsWith("/pedidos-remocao")) return "pedidos-remocao";

  return "gestao-propostas";
};

  const activePage = getActivePage();

  const isActive = (pageKey) => activePage === pageKey;

  return (
    <div className="sidebar-static-buttons">
      {/* Gestão de Propostas (com toggle) */}
      <div className={`btn ${isActive("gestao-propostas") ? "active" : ""}`}>
        <div
          className="btn-label"
          onClick={() => navigate("/admin")}
          style={{ flex: 1, cursor: "pointer" }}
        >
          Gestão de Propostas
        </div>
        <div onClick={() => setMostrarOcultas(!mostrarOcultas)} style={{ cursor: "pointer" }}>
          {mostrarOcultas ? <FiChevronUp /> : <FiChevronDown />}
        </div>
      </div>

      {/* Propostas Ocultas */}
      {mostrarOcultas && (
        <button className="propostas-ocultas-btn">Propostas Ocultas</button>
      )}

      {/* Gestão de Utilizadores */}
      <button
        className={`btn ${isActive("gestao-utilizadores") ? "active" : ""}`}
        onClick={() => navigate("/gestao-utilizadores")}
      >
        Gestão de Utilizadores
      </button>

      {/* Gestão de Empresas */}
      <button
        className={`btn ${isActive("gestao-empresas") ? "active" : ""}`}
        onClick={() => navigate("/gestao-empresas")}
      >
        Gestão de Empresas
      </button>

      {/* Gestão de Gestores */}
      <button
        className={`btn ${isActive("gestao-gestores") ? "active" : ""}`}
        onClick={() => navigate("/gestao-gestores")}
      >
        Gestão de Gestores
      </button>

      {/* Pedidos de Remoção */}
      <button
        className={`btn ${isActive("pedidos-remocao") ? "active" : ""}`}
        onClick={() => navigate("/pedidos-remocao")}
      >
        Pedidos de Remoção
      </button>
    </div>
  );
};

export default SidebarAdmin;
