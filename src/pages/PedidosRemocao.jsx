import React, { useEffect, useState } from 'react';
import './pedidosremocao.css';
import { FiSearch, FiBell } from 'react-icons/fi';
import SidebarAdmin from '../components/SidebarAdmin';
import axios from 'axios';
import CardRemocao from '../components/CardRemocao';

const PedidosRemocao = () => {
  const [utilizadores, setUtilizadores] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/users')
      .then(response => {
        const alunos = response.data.filter(user => user.roleid === 2); // Estudantes
        setUtilizadores(alunos);
      })
      .catch(error => console.error('Erro ao buscar utilizadores:', error));
  }, []);

  const handleRemoverConta = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/users/${id}`);
      setUtilizadores(prev => prev.filter(aluno => aluno.user_id !== id));
    } catch (error) {
      console.error('Erro ao remover conta:', error);
    }
  };

  return (
    <div className="admin-page-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      <SidebarAdmin activePage="pedidos-remocao" />

      <div className="admin-page">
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

        <div className="main-content no-padding">
          <h3 className="titulo-remocao">Pedidos de Remoção</h3>
          <div className="conteudo-remocao">
            {utilizadores.map((user) => (
              <CardRemocao
                key={user.user_id}
                nome={user.nome_user}
                curso={user.curso || 'Curso não definido'}
                papel="Estudante"
                imagem="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
                onRemover={() => handleRemoverConta(user.user_id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PedidosRemocao;
