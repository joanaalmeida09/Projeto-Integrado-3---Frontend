import React, { useEffect, useState } from "react";
import "./gestaoutilizadores.css";
import {
  FiSearch,
  FiBell,
  FiPlus
} from "react-icons/fi";
import SidebarAdmin from "../components/SidebarAdmin";

const GestaoUtilizadores = () => {
  const [activeTab, setActiveTab] = useState("alunos");

  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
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
      <SidebarAdmin activePage="gestao-utilizadores" />

      {/* Conteúdo principal */}
      <div className="main-content no-padding">
        <h3 className="titulo-utilizadores">Gestão de Utilizadores</h3>

        <div className="header-utilizadores">
          <div className="tabs-utilizadores-container">
            {[
              { id: "alunos", label: "Alunos/ Ex-Alunos" },
              { id: "empresas", label: "Empresas" },
              { id: "gestores", label: "Gestores de Departamentos" },
            ].map((tab) => (
              <div
                key={tab.id}
                className={`tab-utilizadores-item ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </div>
            ))}
            <div
              className="tab-utilizadores-indicator"
              style={{ left: `${["alunos", "empresas", "gestores"].indexOf(activeTab) * 160}px` }}
            />
          </div>

          {/* Botão com texto dinâmico */}
          <button className="btn-criar-conta-utilizador">
            <FiPlus />
            {activeTab === "alunos" && " Criar Conta Aluno"}
            {activeTab === "empresas" && " Criar Conta Empresa"}
            {activeTab === "gestores" && " Criar Conta Gestor"}
          </button>
        </div>

        {/* Conteúdo dinâmico por aba */}
        <div className="conteudo-utilizadores">
          {activeTab === "alunos" && <></>}
          {activeTab === "empresas" && <></>}
          {activeTab === "gestores" && <></>}
        </div>
      </div>
    </div>
  );
};

export default GestaoUtilizadores;
