import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SidebarCompany = () => {
  const navigate = useNavigate();
  const location = useLocation();

  
  const isOnDesativadas = location.pathname.startsWith("/propostas-desativadas");
  const isOnAtivas = location.pathname === "/empresa";

  const [mostrarDesativadas, setMostrarDesativadas] = useState(isOnDesativadas);

  useEffect(() => {
    if (isOnDesativadas) {
      setMostrarDesativadas(true);
    }
  }, [location.pathname]);

  
  const handlePropostasClick = () => {
    navigate("/empresa");
    setMostrarDesativadas((prev) => !isOnAtivas || !prev);
  };

 
  const getActivePage = () => {
    if (isOnDesativadas) return "propostas-desativadas";
    if (location.pathname === "/historico-visualizacoes") return "historico";
    return "propostas-ativas";
  };

  const activePage = getActivePage();
  const isActive = (pageKey) => activePage === pageKey;

  return (
    <div className="sidebar-static-buttons">
      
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

      
      {mostrarDesativadas && (
        <button
          className={`btn ${isActive("propostas-desativadas") ? "active" : ""}`}
          onClick={() => navigate("/propostas-desativadas")}
        >
          Propostas Desativadas
        </button>
      )}
    </div>
  );
};

export default SidebarCompany;
