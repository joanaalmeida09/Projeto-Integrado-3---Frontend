
import React, { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';
import "./gestaoutilizadores.css";
import { FiSearch, FiBell, FiPlus } from "react-icons/fi";
import axios from "axios";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import VisualizarPerfilAluno from '../../components/VerPerfilAluno'; // Fixed import name

const VisualizarPerfil = () => {
    const { id } = useParams();
  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar onSearch={null} />
      {/* Sidebar */}
      <SidebarAdmin activePage="gestao-utilizadores" />

      {/* Conteúdo principal */}
      <div className="main-content full-height">
        {/* Profile component taking full area */}
        <VisualizarPerfilAluno id={id} edit={true} />

      </div>
    </div>
  );
};

export default VisualizarPerfil;