import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SidebarCompany = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Verifica em que página estamos
  const isOnDesativadas = location.pathname.startsWith("/propostas-desativadas");
  const isOnAtivas = location.pathname === "/empresa";

  const [mostrarDesativadas, setMostrarDesativadas] = useState(isOnDesativadas);

  useEffect(() => {
    if (isOnDesativadas) {
      setMostrarDesativadas(true);
    }
  }, [location.pathname]);

  // Lógica para navegar para a página de propostas
  const handlePropostasClick = () => {
    navigate("/empresa");
    setMostrarDesativadas((prev) => !isOnAtivas || !prev);
  };

  // Determina qual botão deve estar com a classe "active"
  const getActivePage = () => {
    if (isOnDesativadas) return "propostas-desativadas";
    if (location.pathname === "/historico-visualizacoes") return "historico";
    return "propostas-ativas";
  };

  const activePage = getActivePage();
  const isActive = (pageKey) => activePage === pageKey;

  return (
    <div className="sidebar-static-buttons">
      {/* Botão principal de Propostas */}
      <div
        className={`btn ${
          isActive("propostas-ativas") || isActive("propostas-desativadas") ? "active" : ""
        }`}
      >
        <div
          className="btn-label"
          onClick={handlePropostasClick}
          style={{ flex: 1, cursor: "pointer" }}
        >
          Propostas
        </div>
        <div
          onClick={() => setMostrarDesativadas(!mostrarDesativadas)}
          style={{ cursor: "pointer" }}
        >
          {mostrarDesativadas ? <FiChevronUp /> : <FiChevronDown />}
        </div>
      </div>

      {/* Submenu visível se estiver expandido */}
      {mostrarDesativadas && (
        <button
          className={`btn ${isActive("propostas-desativadas") ? "active" : ""}`}
          onClick={() => navigate("/propostas-desativadas")}
        >
          Propostas Desativadas
        </button>
      )}

      {/* Histórico de Visualizações */}
      <button
        className={`btn ${isActive("historico") ? "active" : ""}`}
        onClick={() => navigate("/historico-visualizacoes")}
      >
        Histórico de Visualizações
      </button>
    </div>
  );
};

export default SidebarCompany;
