
import React, { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';
import "./verPerfilEstudante.css";
import axios from "axios";
import SidebarEstudante from "./SidebarEstudante";
import Navbar from "../../components/navbar";
import PerfilAluno from '../../components/PerfilEstudante';

const VisualizarPerfil = () => {
    const { id } = useParams();
  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar/>

      {/* Sidebar */}
      <SidebarEstudante  />

      {/* Conteúdo principal */}
      <div className="main-content full-height">
        {/* Profile component taking full area */}
        <PerfilAluno />

      </div>
    </div>
  );
};

export default VisualizarPerfil;