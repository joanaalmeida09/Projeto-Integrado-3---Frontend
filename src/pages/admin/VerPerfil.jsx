import React from "react";
import "./gestaoutilizadores.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import VerPerfilAluno from "../../components/PerfilAluno"; // Import fixo

const VerPerfil = () => {
  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      {/* Navbar global */}
      <Navbar />

      {/* Sidebar do admin com página ativa */}
      <SidebarAdmin activePage="gestao-utilizadores" />

      {/* Conteúdo principal com o componente de perfil */}
      <div className="main-content full-height">
        <VerPerfilAluno />
      </div>
    </div>
  );
};

export default VerPerfil;
