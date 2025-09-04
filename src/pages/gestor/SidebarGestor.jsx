import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SidebarGestor = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isOnPropostasOcultas = location.pathname.startsWith("/gestor/propostas-ocultas");
  const isOnGestaoPropostas = location.pathname === "/gestor";

  const [mostrarOcultas, setMostrarOcultas] = useState(isOnPropostasOcultas);

  useEffect(() => {
    if (isOnPropostasOcultas) {
      setMostrarOcultas(true);
    }
  }, [location.pathname]);

  const handleGestaoClick = () => {
    navigate("/gestor");
    setMostrarOcultas((prev) => !isOnGestaoPropostas || !prev);
  };

  const getActivePage = () => {
    if (isOnPropostasOcultas) return "propostas-ocultas";
    if (location.pathname.startsWith("/gestor/gestao-empresas")) return "gestao-empresas";
    if (location.pathname.startsWith("/gestor/pedidos-remocao")) return "pedidos-remocao";

    return "gestao-propostas";
  };

  const activePage = getActivePage();
  const isActive = (pageKey) => activePage === pageKey;

  return (
    <div className="sidebar-static-buttons">
      {/* Gestão de Propostas */}
      <div className={`btn ${isActive("gestao-propostas") || isActive("propostas-ocultas") ? "active" : ""}`}>
        <div
          className="btn-label"
          onClick={handleGestaoClick}
          style={{ flex: 1, cursor: "pointer" }}
        >
          Gestão de Propostas
        </div>
        <div
          onClick={() => setMostrarOcultas(!mostrarOcultas)}
          style={{ cursor: "pointer" }}
        >
          {mostrarOcultas ? <FiChevronUp /> : <FiChevronDown />}
        </div>
      </div>

      {/* Submenu: Propostas Ocultas */}
      {mostrarOcultas && (
        <button
          className={`btn ${isActive("propostas-ocultas") ? "active" : ""}`}
          onClick={() => navigate("/gestor/propostas-ocultas")}
        >
          Propostas Ocultas
        </button>
      )}

      {/* Gestão de Empresas */}
      <button
        className={`btn ${isActive("gestao-empresas") ? "active" : ""}`}
        onClick={() => navigate("/gestor/gestao-empresas")}
      >
        Gestão de Empresas
      </button>

      {/* Pedidos de Remoção */}
      <button
        className={`btn ${isActive("pedidos-remocao") ? "active" : ""}`}
        onClick={() => navigate("/gestor/pedidos-remocao")}
      >
        Pedidos de Remoção
      </button>
    </div>
  );
};

export default SidebarGestor;
