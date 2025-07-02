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

      {mostrarOcultas && (
        <button className="propostas-ocultas-btn">Propostas Ocultas</button>
      )}

      <button
        type="button"
        className={`btn ${isActive("/gestao-utilizadores") ? "active" : ""}`}
        onClick={() => navigate("/gestao-utilizadores")}
      >
        Gestão de Utilizadores
      </button>

      <button type="button" className="btn">Gestão de Empresas</button>
      <button type="button" className="btn">Gestão de Gestores</button>
      <button type="button" className="btn">Pedidos de Remoção</button>
    </div>
  );
};

export default SidebarAdmin;
