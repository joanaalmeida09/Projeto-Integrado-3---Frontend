import React, { useEffect, useState } from "react";
import "./PaginaAdministrador.css";
import {
  FiSearch,
  FiBell,
  FiEyeOff,
  FiPlus,
  FiEdit
} from "react-icons/fi";
import BootstrapCard from "../../components/card";
import SidebarAdmin from "../../components/SidebarAdmin";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PaginaAdministrador = () => {
  const [proposta, setProposta] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData?.nome_role || userData.nome_role !== "Administrador") {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    const fetchPropostas = async () => {
      try {
        const res = await axios.get("http://localhost:8000/propostas");
        setProposta(res.data);
      } catch (error) {
        console.error("Erro ao buscar propostas:", error);
      }
    };
    fetchPropostas();
  }, []);

  return (
    <div className="admin-page">
      {/* Navbar */}
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <img
            src="/assets/img/logo.png"
            alt="FinderJob Logo"
            className="admin-logo"
          />
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input type="text" placeholder="Procura algo..." disabled />
          </div>
        </div>
        <div className="admin-navbar-right">
          <button className="icon-button">
            <FiBell className="notification-icon" />
          </button>
          <img
            src="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
            alt="Utilizador"
            className="avatar-img"
          />
        </div>
      </nav>

      {/* Sidebar */}
      <SidebarAdmin activePage="admin" />

      {/* Botões topo direito */}
      <div className="action-buttons">
        <button className="action-btn">
          <FiEyeOff />
          Ocultar Proposta
        </button>
        <button
          className="action-btn"
          onClick={() => navigate("/adicionar-proposta")}
        >
          <FiPlus />
          Adicionar Proposta
        </button>
        <button className="action-btn">
          <FiEdit />
          Editar Página
        </button>
      </div>

      {/* Conteúdo principal */}
      <div className="main-content">
        <div className="topo-propostas">
          <h3 className="titulo-propostas">Gestão de Propostas</h3>
        </div>

        {/* Cards */}
        <div className="cards-container">
          {proposta.map((p, index) => (
            <BootstrapCard
              key={p.id_proposta}
              id={p.id_proposta}
              photoUrl={p.photo_path}
              title={p.titulo}
              description={p.descricao}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaginaAdministrador;


