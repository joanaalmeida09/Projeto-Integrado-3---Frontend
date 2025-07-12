import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './navbar.css';

const Navbar = ({ onSearch }) => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [query, setQuery] = useState('');
  const [notificacoes, setNotificacoes] = useState([]);
  const profileDropdownRef = useRef(null);
  const notificationDropdownRef = useRef(null);

  const userData = JSON.parse(localStorage.getItem('userData'));
  const userId = userData?.user_id;
  const nomeRole = userData?.roleid;
  const roleId = userData?.roleid;

  const handleLogoClick = () => {
    if (!userData) return;

    if (nomeRole === "Administrador") {
      navigate("/admin");
    } else if (nomeRole === "Aluno/Ex-Aluno") {
      navigate("/estudante");
    } else if (nomeRole === "Empresa") {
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

  const toggleProfileDropdown = () => {
    setShowDropdown(prev => !prev);
    setShowNotifications(false);
  };

  const toggleNotificationDropdown = () => {
    setShowNotifications(prev => !prev);
    setShowDropdown(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileDropdownRef.current && !profileDropdownRef.current.contains(event.target) &&
        notificationDropdownRef.current && !notificationDropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🔔 Buscar notificações do utilizador
  useEffect(() => {
    if (!userId || (roleId !== 1 && roleId !== 2)) return;

    axios.get('http://localhost:8000/notificacoes')
      .then(res => {
        const notificacoesFiltradas = res.data.filter(n =>
          n.USER_ID === userId &&
          (roleId === 1 ? n.ALVO_NOTIFICACAO === "Empresa" : n.ALVO_NOTIFICACAO === "Aluno/Ex-Aluno")
        );
        setNotificacoes(notificacoesFiltradas);
      })
      .catch(err => {
        console.error('Erro ao buscar notificações:', err);
      });
  }, [userId, roleId]);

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
        {/* 🔔 Ícone de Notificação com dropdown */}
        {(roleId === 1 || roleId === 2) && (
          <div className="notification-wrapper" ref={notificationDropdownRef}>
            <button className="icon-button" onClick={toggleNotificationDropdown}>
              <div className="notification-container">
                <FiBell className="notification-icon" />
                {notificacoes.length > 0 && (
                  <span className="notification-badge">{notificacoes.length}</span>
                )}
              </div>
            </button>
            {showNotifications && (
              <div className="notification-dropdown">
                {notificacoes.length > 0 ? (
                  notificacoes.map((noti, index) => (
                    <div key={index} className="notification-item">
                      <strong>{noti.TITULONOTIFICACAO}</strong>
                      <p>{noti.DESCRICAO}</p>
                    </div>
                  ))
                ) : (
                  <div className="notification-item">Sem notificações</div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="profile-dropdown" ref={profileDropdownRef}>
          <button className="icon-button" onClick={toggleProfileDropdown}>
            <FiUser className="profile-icon" />
          </button>

          {showDropdown && (
            <div className="dropdown-menu">
              {nomeRole === "Aluno/Ex-Aluno" && (
                <div className="dropdown-item" onClick={() => navigate("/verPerfilEstudante")}>
                  <FiUser />
                  <span>Informação Pessoal</span>
                </div>
              )}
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
