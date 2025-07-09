import React, { useState } from "react";
import "./gestaoempresas.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";

const GestaoEmpresas = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="admin-page-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      {/* Sidebar */}
      <SidebarAdmin activePage="gestao-empresas" />

      {/* Conteúdo principal */}
      <div className="admin-page">
        {/* Navbar reutilizável */}
        <Navbar onSearch={setSearchTerm} />

        {/* Conteúdo principal */}
        <div className="main-content no-padding">
          <h3 className="titulo-empresas">Gestão de Empresas</h3>

          <div className="conteudo-empresas">
            {/* Conteúdo da página de empresas vai aqui */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestaoEmpresas;
