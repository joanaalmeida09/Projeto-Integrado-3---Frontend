import React, { useEffect, useState } from 'react';
import './pedidosremocao.css';
import { FiSearch, FiBell } from 'react-icons/fi';
import SidebarAdmin from '../../components/SidebarAdmin';
import axios from 'axios';
import CardRemocao from '../../components/CardRemocao.jsx';
import Swal from 'sweetalert2'

const PedidosRemocao = () => {
  const [utilizadores, setUtilizadores] = useState([]);
  const [AlunosCursos, setAlunosCursos] = useState([]);
  const [cursos, setCursos] = useState([]);


  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await axios.get("http://localhost:8000/cursos");
        setCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar cursos:", error);
      }
    };
    fetchCursos();
  }, []);

  useEffect(() => {
    const fetchAlunosCursos = async () => {
      try {
        const response = await axios.get("http://localhost:8000/aluno_curso");
        setAlunosCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar alunos e cursos:", error);
      }
    };
    fetchAlunosCursos();
  }, []);

  useEffect(() => {
    axios.get('http://localhost:8000/users')
      .then(response => {
        const alunos = response.data.filter(user => user.roleid === 2); // Estudantes
        setUtilizadores(alunos);
      })
      .catch(error => console.error('Erro ao buscar utilizadores:', error));
  }, []);

  const getCursoNome = (userId) => {
    const alunoCurso = AlunosCursos.find(ac => ac.user_id === userId);
    if (alunoCurso) {
      const curso = cursos.find(c => c.id_curso === alunoCurso.id_curso);
      return curso?.nome_curso || "Curso não encontrado";
    }
    return "Sem curso";
  };

  const handleRemoverConta = async (id) => {
  const result = await Swal.fire({
    title: "Tens a certeza que queres eliminar?",
    text: "Tu não vais poder reverter esta operação!",
    icon: "warning",
    showCancelarButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Eliminar mesmo assim"
  });

  if (result.isConfirmed) {
    try {
      await axios.delete(`http://localhost:8000/users/${id}`);
      setUtilizadores(prev => prev.filter(aluno => aluno.user_id !== id));
      Swal.fire("Deleted!", "The account has been removed.", "success");
    } catch (error) {
      console.error("Erro ao remover conta:", error);
      Swal.fire("Erro!", "Ocorreu um erro ao remover a conta.", "error");
    }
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
                curso={getCursoNome(user.user_id)}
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
