import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SidebarCompany = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Guard robusto: só permite entrar se for Empresa (roleid=1) OU nome da role incluir "empresa"
  const guardRan = useRef(false);
  useEffect(() => {
    if (guardRan.current) return; // evita duplo disparo em dev/StrictMode
    guardRan.current = true;

    const userData = JSON.parse(localStorage.getItem("userData"));
    const roleId   = Number(userData?.roleid);
    const roleName = (userData?.nome_role || "").toLowerCase();

    const isEmpresa = roleId === 1 || roleName.includes("empresa");
    if (!isEmpresa) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // ----- UI / navegação -----
  const isOnDesativadas = location.pathname.startsWith("/propostas-desativadas");
  const isOnAtivas      = location.pathname === "/empresa";

  const [mostrarDesativadas, setMostrarDesativadas] = useState(isOnDesativadas);

  useEffect(() => {
    if (isOnDesativadas) setMostrarDesativadas(true);
  }, [location.pathname, isOnDesativadas]);

  const handlePropostasClick = () => {
    navigate("/empresa");
    // mantém ou recolhe submenu; se já estás em /empresa, alterna; caso contrário, não mexe
    setMostrarDesativadas(prev => (isOnAtivas ? !prev : prev));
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
      {/* Botão principal Propostas + toggle */}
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
          aria-label={mostrarDesativadas ? "Recolher submenu" : "Expandir submenu"}
          title={mostrarDesativadas ? "Recolher" : "Expandir"}
        >
          {mostrarDesativadas ? <FiChevronUp /> : <FiChevronDown />}
        </div>
      </div>

      {/* Subitem: Propostas Desativadas */}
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
