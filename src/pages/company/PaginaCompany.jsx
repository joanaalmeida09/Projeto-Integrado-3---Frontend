import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./PaginaCompany.css"; 
import { FiBell } from "react-icons/fi";

const PaginaCompany = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData?.nome_role || userData.nome_role !== "Empresa") {
      navigate("/login");
    }
  }, []);

  return (
    <div className="company-page">
      {/* Navbar simples */}
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <img
            src="/assets/img/logo.png"
            alt="FinderJob Logo"
            className="admin-logo"
          />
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

      <div className="main-content">
        <h3 className="titulo-propostas">Área da Empresa</h3>
        <p>Bem-vindo(a)! Em breve poderá gerir as suas propostas aqui.</p>
      </div>
    </div>
  );
};

export default PaginaCompany;
