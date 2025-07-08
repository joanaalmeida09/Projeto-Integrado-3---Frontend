import React from "react";
import "./gestaogestores.css";
import { FiSearch, FiBell } from "react-icons/fi";
import SidebarAdmin from "../../components/SidebarAdmin";

const GestaoGestores = () => {
  return (
    <div className="admin-page-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      <SidebarAdmin activePage="gestao-gestores" />

      <div className="admin-page">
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
