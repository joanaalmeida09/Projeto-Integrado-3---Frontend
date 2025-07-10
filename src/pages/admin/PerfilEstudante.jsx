import React, { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./CriarPerfilUtilizador.css";
import axios from 'axios';
import Swal from 'sweetalert2';

const PerfilAluno = ({ id }) => {
  const navigate = useNavigate();

  // States
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [idade, setIdade] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);

  // Buscar dados do estudante
  useEffect(() => {
    const fetchEstudante = async () => {
      try {
        if (!id) return;
        console.log("ID do estudante:", id);
        const response = await axios.get(`http://localhost:8000/users/${id}`);
        const estudanteData = response.data;

        setNomeCompleto(estudanteData.nome_user || "");
        setIdade(estudanteData.Idade || "");
        setEmail(estudanteData.email || "");
        setContacto(estudanteData.contacto || "");
      } catch (error) {
        console.error("Erro ao buscar estudante:", error);
        Swal.fire({
          icon: 'error',
          title: 'Erro',
          text: 'Não foi possível carregar os dados do estudante.',
        });
      }
    };
    fetchEstudante();
  }, [id]);

  const handleRemoverPerfil = async (userId) => {
    try {
      const response = await axios.post(`http://localhost:8000/remocao_estudante/${userId}`);
      if (response.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Sucesso',
          text: 'Foi efetuado o pedido de remoção do perfil.',
        });
        navigate('/');
      }
    } catch (error) {
      console.error("Erro ao remover perfil:", error);
      Swal.fire({
        icon: 'error',
        title: 'Erro',
        text: 'Não foi possível efetuar o pedido de remoção do perfil.',
      });
    }
  };

  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await axios.get('http://localhost:8000/cursos');
        setCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar cursos:", error);
        Swal.fire({
          icon: 'error',
          title: 'Erro',
          text: 'Não foi possível carregar os cursos.',
        });
      }
    };
    fetchCursos();
  }, []);

  useEffect(() => {
    const fetchCurso = async () => {
      try {
        if (!id) return;
        const response = await axios.get(`http://localhost:8000/aluno_curso`);
        let numberID = parseInt(id, 10);
        const alunoCurso = response.data.find(ac => ac.user_id === numberID);
        console.log("Curso do aluno:", alunoCurso);
        if (alunoCurso) {
          setCurso(alunoCurso.id_curso);
        } else {
          setCurso("");
        }
      } catch (error) {
        console.error("Erro ao buscar curso do aluno:", error);
        Swal.fire({
          icon: 'error',
          title: 'Erro',
          text: 'Não foi possível carregar o curso do aluno.',
        });
      }
    };
    fetchCurso();
  }, [id]);


  // Function to get course name by ID
  const getCursoNome = (cursoId) => {
    const cursoEncontrado = cursos.find(c => c.id_curso === cursoId);
    return cursoEncontrado ? cursoEncontrado.nome_curso : "";
  };

  return (
    <div className="perfil-container">
      <div className="perfil-wrapper">
        <div className="perfil-lado-esquerdo">
          <button 
            className="voltar-button" 
            onClick={() => navigate(-1)}
          >
            <FiArrowLeft />
          </button>
          
          <img
            src="/default-avatar.png"
            alt="Foto de Perfil"
            className="foto-perfil"
          />
          <h2 className="nome" id="nome">{nomeCompleto}</h2>
          <p className="funcao">Estudante</p>
          
          <div className="menu-buttons">
            <button className="menu-btn active">
              <span className="menu-icon">👤</span>
              Informação Pessoal
            </button>
            <button className="menu-btn">
              <span className="menu-icon">✏️</span>
              Editar Perfil
            </button>
            <button className="menu-btn" onClick={() => {handleRemoverPerfil(id)}}>
              <span className="menu-icon">🗑️</span>
              Remover Perfil
            </button>
          </div>
        </div>

        <div className="perfil-lado-direito">
          <h2>Informação Pessoal</h2>

          <div className="info-linha">
            <strong>Nome Completo</strong>
            <p>{nomeCompleto}</p>
          </div>

          <div className="info-linha">
            <strong>Idade</strong>
            <p>{idade}</p>
          </div>

          <div className="info-linha">
            <strong>Email</strong>
            <p>{email}</p>
          </div>

          <div className="info-linha">
            <strong>Contacto</strong>
            <p>{contacto}</p>
          </div>

          <div className="info-linha">
            <strong>Curso</strong>
            <p>{getCursoNome(curso)}</p>
          </div>

          <div className="info-linha">
            <strong>Função</strong>
            <p>Estudante</p>
          </div>

         
        </div>
      </div>
    </div>
  );
};

export default PerfilAluno;