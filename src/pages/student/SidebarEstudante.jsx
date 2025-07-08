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
        <i className="bi bi-briefcase-fill"></i>
        Propostas
      </button>

      <button
        className={`btn ${activePage === "favoritos" ? "active" : ""}`}
        onClick={() => alert("Favoritos ainda não implementado")}
      >
        <i className="bi bi-heart-fill"></i>
        Favoritos
      </button>
    </div>
  );
};

export default SidebarEstudante;
