import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './navbar.css';

const API_URL = 'http://localhost:8000';

const Navbar = ({ onSearch, autoFocus = true }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [query, setQuery] = useState('');

  // ---- Notificações
  const [notificacoes, setNotificacoes] = useState([]);
  const [unreadTotal, setUnreadTotal] = useState(0);
  const [loadingNotifs, setLoadingNotifs] = useState(false);

  const profileDropdownRef = useRef(null);
  const notificationDropdownRef = useRef(null);
  const searchInputRef = useRef(null);   // <- ref do input de pesquisa

  const userData = JSON.parse(localStorage.getItem('userData'));
  const userId = userData?.user_id;
  const nomeRole = userData?.nome_role || '';
  const roleId = userData?.roleid;

  // Focar o campo de pesquisa APENAS no mount (se autoFocus === true)
  useEffect(() => {
    if (autoFocus) {
      searchInputRef.current?.focus();
    }
    // deps vazias -> só corre no mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- Info só para estudante
  const [statusAluno, setStatusAluno] = useState(null); // 'ALUNO' | 'EX_ALUNO' | null
  const [nomeAluno, setNomeAluno] = useState('');

  const handleLogoClick = () => {
    if (!userData) return;
    if (nomeRole === 'Administrador') navigate('/admin');
    else if (nomeRole === 'Aluno/Ex-Aluno') navigate('/estudante');
    else if (nomeRole === 'Empresa') navigate('/empresa');
    else if (nomeRole.toLowerCase().includes('gestor')) navigate('/gestor');
    else navigate('/login');
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleSearchChange = (e) => {
    const v = e.target.value;
    setQuery(v);
    onSearch?.(v);
  };

  const toggleProfileDropdown = () => {
    setShowDropdown(prev => !prev);
    setShowNotifications(false);
  };

  const toggleNotificationDropdown = () => {
    setShowNotifications(prev => !prev);
    setShowDropdown(false);
    if (!showNotifications) {
      refreshNotifications();
    }
  };

  // fechar quando clica fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target) &&
        notificationDropdownRef.current &&
        !notificationDropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ---- Carregar status + nome do aluno
  const loadAlunoInfo = async () => {
    try {
      if (!userId || roleId !== 2) return;
      const resp = await axios.get(`${API_URL}/users/${userId}`);
      let data = resp.data || {};
      if (Array.isArray(data)) data = data[0] || {};
      if (data?.user && typeof data.user === 'object') data = data.user;

      setStatusAluno(data?.status_aluno || data?.STATUS_ALUNO || 'ALUNO');

      const nomeApi =
        data?.nome_user ??
        data?.NOME_USER ??
        data?.nome ??
        data?.NOME ??
        data?.name ??
        data?.nome_completo ??
        data?.NOME_COMPLETO ??
        [data?.first_name, data?.last_name].filter(Boolean).join(' ').trim();

      const nomeLocal =
        userData?.nome_user ??
        userData?.nome ??
        userData?.name ??
        [userData?.first_name, userData?.last_name].filter(Boolean).join(' ').trim();

      setNomeAluno(String(nomeApi || nomeLocal || '').trim());
    } catch (e) {
      console.error('Erro ao carregar status/nome do aluno:', e);
      setStatusAluno('ALUNO');
      const nomeLocal =
        userData?.nome_user ??
        userData?.nome ??
        userData?.name ??
        [userData?.first_name, userData?.last_name].filter(Boolean).join(' ').trim();
      setNomeAluno(String(nomeLocal || '').trim());
    }
  };

  useEffect(() => {
    loadAlunoInfo();
  }, [userId, roleId, location.pathname]);

  useEffect(() => {
    if (roleId !== 2) return;
    const handler = () => loadAlunoInfo();
    window.addEventListener('alunoInfoUpdated', handler);
    return () => window.removeEventListener('alunoInfoUpdated', handler);
  }, [roleId, userId]);

  // ---- Funções de Notificações
  const loadNotifications = async () => {
    if (!userId) return;
    setLoadingNotifs(true);
    try {
      const [listRes, countRes] = await Promise.all([
        axios.get(`${API_URL}/notificacoes/user/${userId}`),
        axios.get(`${API_URL}/notificacoes/user/${userId}/unread-count`)
      ]);
      const list = Array.isArray(listRes.data) ? listRes.data : [];
      const total = Number(countRes?.data?.total ?? 0);
      setNotificacoes(list);
      setUnreadTotal(total);
    } catch (e) {
      console.error('Erro ao buscar notificações:', e);
    } finally {
      setLoadingNotifs(false);
    }
  };

  const refreshNotifications = () => loadNotifications();

  // Polling leve a cada 20s
  useEffect(() => {
    if (!userId) return;
    loadNotifications();
    const t = setInterval(loadNotifications, 20000);
    return () => clearInterval(t);
  }, [userId]);

  const marcarUmaComoLida = async (id_notificacao) => {
    try {
      await axios.patch(`${API_URL}/notificacoes/${id_notificacao}/read`);
      setNotificacoes(prev =>
        prev.map(n => n.id_notificacao === id_notificacao ? { ...n, status: 'READ', lida_em: new Date().toISOString() } : n)
      );
      setUnreadTotal(t => Math.max(0, t - 1));
    } catch (e) {
      console.error('Erro ao marcar como lida:', e);
    }
  };

  const marcarTodasComoLidas = async () => {
    try {
      await axios.patch(`${API_URL}/notificacoes/user/${userId}/read-all`);
      setNotificacoes(prev => prev.map(n => ({ ...n, status: 'READ', lida_em: n.lida_em || new Date().toISOString() })));
      setUnreadTotal(0);
    } catch (e) {
      console.error('Erro ao marcar todas:', e);
    }
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <img
          src="/assets/img/logo.png"
          alt="FinderJob Logo"
          className="admin-logo"
          onClick={handleLogoClick}
          style={{ cursor: 'pointer' }}
        />
        {onSearch && (
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Procura algo..."
              value={query}
              onChange={handleSearchChange}
            />
          </div>
        )}
      </div>

      <div className="admin-navbar-right">
        {/* Badge só para estudante */}
        {roleId === 2 && (
          <div className="student-badge" aria-label="estado e nome do aluno">
            <div className="student-badge-top">
              {statusAluno === 'EX_ALUNO' ? 'Ex-aluno' : 'Aluno'}
            </div>
            {nomeAluno && <div className="student-badge-bottom">{nomeAluno}</div>}
          </div>
        )}

        {/* Sininho de notificações */}
        {userId && (
          <div className="notification-wrapper" ref={notificationDropdownRef}>
            <button className="icon-button" onClick={toggleNotificationDropdown} aria-label="notificações">
              <div className="notification-container">
                <FiBell className="notification-icon" />
                {unreadTotal > 0 && (
                  <span className="notification-badge">{unreadTotal}</span>
                )}
              </div>
            </button>
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <strong>Notificações</strong>
                  <div className="notification-actions">
                    <button
                      className="notif-action"
                      onClick={marcarTodasComoLidas}
                      disabled={unreadTotal === 0}
                      title="Marcar todas como lidas"
                    >
                      Marcar todas
                    </button>
                    <button className="notif-action" onClick={refreshNotifications} title="Atualizar">
                      Atualizar
                    </button>
                  </div>
                </div>

                {loadingNotifs && (
                  <div className="notification-item">A carregar…</div>
                )}

                {!loadingNotifs && notificacoes.length === 0 && (
                  <div className="notification-item">Sem notificações</div>
                )}

                {!loadingNotifs && notificacoes.map((noti) => (
                  <div
                    key={noti.id_notificacao}
                    className={`notification-item ${noti.status === 'UNREAD' ? 'unread' : ''}`}
                  >
                    <div className="notification-item-main">
                      <strong>{noti.titulonotificacao}</strong>
                      <p>{noti.descricao}</p>
                      <div className="notification-meta">
                        {new Date(noti.createdAt).toLocaleString()}
                      </div>
                    </div>
                    {noti.status === 'UNREAD' && (
                      <button
                        className="notif-mark-read"
                        onClick={() => marcarUmaComoLida(noti.id_notificacao)}
                        title="Marcar como lida"
                      >
                        Lida
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="profile-dropdown" ref={profileDropdownRef}>
          <button className="icon-button" onClick={toggleProfileDropdown} aria-label="perfil">
            <FiUser className="profile-icon" />
          </button>

          {showDropdown && (
            <div className="profile-menu">
              {location.pathname === '/estudante' && (
                <div className="dropdown-item" onClick={() => navigate('/verPerfilEstudante')}>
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

// Evita rerenders desnecessários do Navbar quando o pai re-renderiza
export default React.memo(Navbar);
