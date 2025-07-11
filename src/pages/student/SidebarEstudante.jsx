import React from "react";
import { useNavigate } from "react-router-dom";

const SidebarEstudante = ({ activePage }) => {
  const navigate = useNavigate();

  return (
    <div className="sidebar-static-buttons">
      <button
        className={`btn ${activePage === "propostas" ? "active" : ""}`}
        onClick={() => navigate("/estudante")}
      >
        Propostas
      </button>

      <button
        className={`btn ${activePage === "favoritos" ? "active" : ""}`}
        onClick={() => navigate("/favoritos")}
      >
        Favoritos
      </button>
    </div>
  );
};

export default SidebarEstudante;
