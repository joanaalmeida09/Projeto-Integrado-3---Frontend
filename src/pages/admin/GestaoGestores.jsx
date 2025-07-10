import React, { useState } from "react";
import "./gestaogestores.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";

const GestaoGestores = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="admin-page-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      {/* Sidebar */}
      <SidebarAdmin activePage="gestao-gestores" />

      <div className="admin-page">
        {/* Navbar com pesquisa */}
        <Navbar onSearch={setSearchTerm} />

        {/* Conteúdo */}
        <div className="main-content no-padding">
          <h3 className="titulo-gestores">Gestão de Gestores</h3>
          <div className="conteudo-gestores">
            {/* Conteúdo futuro aqui */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestaoGestores;
