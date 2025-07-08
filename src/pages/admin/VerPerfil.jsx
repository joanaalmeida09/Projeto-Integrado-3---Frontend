import React, { useState, useEffect } from "react";
import "./gestaoutilizadores.css";
import { FiSearch, FiBell, FiPlus } from "react-icons/fi";
import axios from "axios";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import VerPerfilAluno from '../../components/PerfilAluno'; // Fixed import name

const VerPerfil = () => {
  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar/>

      {/* Sidebar */}
      <SidebarAdmin activePage="gestao-utilizadores" />

      {/* Conteúdo principal */}
      <div className="main-content full-height">
        {/* Profile component taking full area */}
        <VerPerfilAluno/>
      </div>
    </div>
  );
};

export default VerPerfil;