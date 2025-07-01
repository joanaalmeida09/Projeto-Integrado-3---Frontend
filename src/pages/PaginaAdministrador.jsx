import React, { useEffect, useState } from "react";
import "./PaginaAdministrador.css";
import {
  FiSearch,
  FiBell,
  FiChevronDown,
  FiChevronUp
} from "react-icons/fi";
import BootstrapCard from "../components/card";
import axios from "axios";

const PaginaAdministrador = () => {
  const [proposta, setProposta] = useState([]);
  const [mostrarOcultas, setMostrarOcultas] = useState(false);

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
      <div className="sidebar-static-buttons">
        <button
          type="button"
          className="btn active"
          onClick={() => setMostrarOcultas(!mostrarOcultas)}
        >
          Gestão de Propostas{" "}
          {mostrarOcultas ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {mostrarOcultas && (
          <button className="propostas-ocultas-btn">Propostas Ocultas</button>
        )}
        <button type="button" className="btn">Gestão de Utilizadores</button>
        <button type="button" className="btn">Gestão de Empresas</button>
        <button type="button" className="btn">Gestão de Gestores</button>
        <button type="button" className="btn">Pedidos de Remoção</button>
      </div>

      {/* Conteúdo principal */}
      <div className="main-content">
        <div className="topo-propostas">
          <h3 className="titulo-propostas">Gestão de Propostas</h3>
          <div className="botoes-propostas">
            <button className="admin-btn">
              <i className="bi bi-eye-slash me-2"></i>
              Ocultar Proposta
            </button>
            <button className="admin-btn">
              <i className="bi bi-plus-lg me-2"></i>
              Adicionar Proposta
            </button>
            <button className="admin-btn">
              <i className="bi bi-pencil-square me-2"></i>
              Editar Página
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="cards-container">
          {proposta.map((p, index) => (
            <BootstrapCard
              key={index}
              photoUrl={p.photoUrl}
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
