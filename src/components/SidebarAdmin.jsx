import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SidebarAdmin = () => {
  const [mostrarOcultas, setMostrarOcultas] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const path = location.pathname;

  const isActive = (route) => path.startsWith(route);

  return (
    <div className="sidebar-static-buttons">
      {/* Gestão de Propostas (com toggle) */}
      <div className={`btn ${isActive("/admin") ? "active" : ""}`}>
        <div
          className="btn-label"
          onClick={() => navigate("/admin")}
          style={{ flex: 1 }}
        >
          Gestão de Propostas
        </div>
        <div onClick={() => setMostrarOcultas(!mostrarOcultas)}>
          {mostrarOcultas ? <FiChevronUp /> : <FiChevronDown />}
        </div>
      </div>

      {/* Propostas Ocultas */}
      {mostrarOcultas && (
        <button className="propostas-ocultas-btn">Propostas Ocultas</button>
      )}

      {/* Gestão de Utilizadores */}
      <button
        type="button"
        className={`btn ${isActive("/gestao-utilizadores") ? "active" : ""}`}
        onClick={() => navigate("/gestao-utilizadores")}
      >
        Gestão de Utilizadores
      </button>

      {/* Gestão de Empresas */}
      <button
        type="button"
        className={`btn ${isActive("/gestao-empresas") ? "active" : ""}`}
        onClick={() => navigate("/gestao-empresas")}
      >
        Gestão de Empresas
      </button>

      {/* Gestão de Gestores */}
      <button
        type="button"
        className={`btn ${isActive("/gestao-gestores") ? "active" : ""}`}
        onClick={() => navigate("/gestao-gestores")}
      >
        Gestão de Gestores
      </button>

      {/* Pedidos de Remoção */}
      <button
        type="button"
        className={`btn ${isActive("/pedidos-remocao") ? "active" : ""}`}
        onClick={() => navigate("/pedidos-remocao")}
      >
        Pedidos de Remoção
      </button>
    </div>
  );
};

export default SidebarAdmin;
