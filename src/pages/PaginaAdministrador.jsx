import React from 'react';
import './PaginaAdministrador.css';
import { FiSearch, FiBell } from 'react-icons/fi';

const PaginaAdministrador = () => {
  return (
    <div className="admin-page">
      {/* Navbar */}
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <img src="/assets/img/logo.png" alt="FinderJob Logo" className="admin-logo" />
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

      {/* Gestão de Propostas */}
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
  );
};

export default PaginaAdministrador;
