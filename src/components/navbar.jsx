import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './navbar.css';

const Navbar = ({ onSearch }) => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef(null);

  const userData = JSON.parse(localStorage.getItem('userData'));

  const handleLogoClick = () => {
    if (!userData) return;

    if (userData.nome_role === "Administrador") {
      navigate("/admin");
    } else if (userData.nome_role === "Aluno/Ex-Aluno") {
      navigate("/estudante");
    } else if (userData.nome_role === "Empresa") {
      navigate("/empresa");
    } else {
      navigate("/login");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  const toggleDropdown = () => {
    setShowDropdown(prev => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <img
          src="/assets/img/logo.png"
          alt="FinderJob Logo"
          className="admin-logo"
          onClick={handleLogoClick}
          style={{ cursor: "pointer" }}
        />
        {onSearch && (
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Procura algo..."
              value={query}
              onChange={handleSearchChange}
            />
          </div>
        )}
      </div>

      <div className="admin-navbar-right">
        <button className="icon-button">
          <FiBell className="notification-icon" />
        </button>

        <div className="profile-dropdown" ref={dropdownRef}>
          <button className="icon-button" onClick={toggleDropdown}>
            <FiUser className="profile-icon" />
          </button>

          {showDropdown && (
            <div className="dropdown-menu">
              {userData?.nome_role === "Aluno/Ex-Aluno" && (
                <div className="dropdown-item" onClick={() => navigate("/verPerfilEstudante")}>
                  <FiUser />
                  <span>Informação Pessoal</span>
                </div>
              )}
              <div className="dropdown-item">
                <FiBell />
                <span>Notificações</span>
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider round"></span>
                </label>
              </div>
              <div className="dropdown-item" onClick={handleLogout}>
                <FiLogOut />
                <span>Sair</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
