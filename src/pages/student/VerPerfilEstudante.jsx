import React, { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./verPerfilEstudante.css";
import axios from 'axios';
import Swal from 'sweetalert2';
import { FaUserCircle, FaEdit } from 'react-icons/fa';
import { CiLogout } from 'react-icons/ci';
import SidebarEstudante from "./SidebarEstudante";
import Navbar from "../../components/navbar";

const VisualizarPerfil = () => {
  const navigate = useNavigate();
  
  // Get user ID from localStorage
  const userData = localStorage.getItem('userData');
  const id = JSON.parse(userData).user_id;

  // States
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [idade, setIdade] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);
  const [profile_pic, setProfilePic] = useState("");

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
        setContacto(estudanteData.Contacto || "");
        setProfilePic(estudanteData.profile_pic || "");
      } catch (error) {
        console.error("Erro ao buscar estudante:", error);
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Não foi possível carregar os dados do estudante.",
        });
      }
    };
    fetchEstudante();
  }, [id]);

  const handleRemoverPerfil = async (userId) => {
    try {
      const verificacao = await axios.get(
        `http://localhost:8000/remocao_estudante/`
      );
      const existeRemocao = verificacao.data.some(
        (remocao) => remocao.user_id === userId
      );
      if (existeRemocao) {
        Swal.fire({
          icon: "warning",
          title: "Aviso",
          text: "Já existe um pedido de remoção pendente para este perfil.",
        });
        return;
      } else {
        const response = await axios.post(
          `http://localhost:8000/remocao_estudante/`,
          {
            USER_ID: userId,
            VALIDACAO_REMOCAO: false,
          }
        );
        if (response.status === 201) {
          Swal.fire({
            icon: "success",
            title: "Sucesso",
            text: "Foi efetuado o pedido de remoção do perfil.",
          });
          navigate("/estudante");
        }
      }
    } catch (error) {
      console.error("Erro ao remover perfil:", error);
      Swal.fire({
        icon: "error",
        title: "Erro",
        text: "Não foi possível efetuar o pedido de remoção do perfil.",
      });
    }
  };

  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await axios.get("http://localhost:8000/cursos");
        setCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar cursos:", error);
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Não foi possível carregar os cursos.",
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
        const alunoCurso = response.data.find((ac) => ac.user_id === numberID);
        console.log("Curso do aluno:", alunoCurso);
        if (alunoCurso) {
          setCurso(alunoCurso.id_curso);
        } else {
          setCurso("");
        }
      } catch (error) {
        console.error("Erro ao buscar curso do aluno:", error);
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Não foi possível carregar o curso do aluno.",
        });
      }
    };
    fetchCurso();
  }, [id]);

  // Function to get course name by ID
  const getCursoNome = (cursoId) => {
    const cursoEncontrado = cursos.find((c) => c.id_curso === cursoId);
    return cursoEncontrado ? cursoEncontrado.nome_curso : "";
  };

  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar />

      {/* Sidebar */}
      <SidebarEstudante />

      {/* Conteúdo principal */}
      <div className="main-content full-height">
        {/* Profile content */}
        <div className="perfil-container">
          <div className="perfil-wrapper">
            <div className="perfil-lado-esquerdo">
              <button className="voltar-button" onClick={() => navigate(-1)}>
                <FiArrowLeft />
              </button>

              {profile_pic && (
                <img
                  src={`http://localhost:8000/uploads/${profile_pic}`}
                  alt="Foto de Perfil"
                  className="perfil-foto"
                />
              )}
              {!profile_pic && (
                <img
                  src={"https://openclipart.org/image/800px/346569"}
                  alt="Foto de Perfil"
                  className="perfil-foto"
                />
              )}
              <h2 className="nome" id="nome">
                {nomeCompleto}
              </h2>
              <p className="funcao">Estudante</p>

              <div className="menu-buttons">
                <button className="menu-btn active">
                  <span className="menu-icon"><FaUserCircle className="icon" /></span>
                  Informação Pessoal
                </button>
                <button className="menu-btn">
                  <span className="menu-icon"><FaEdit className="icon" /></span>
                  Editar Perfil
                </button>
                <button
                  className="menu-btn"
                  onClick={() => {
                    handleRemoverPerfil(id);
                  }}
                >
                  <span className="menu-icon"><CiLogout className="icon" /></span>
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
      </div>
    </div>
  );
};

export default VisualizarPerfil;