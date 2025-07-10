import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiArrowLeft } from "react-icons/fi";
import Navbar from "../../components/navbar";
import "./CriarPerfilUtilizador.css";

const VerPerfilAluno = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [aluno, setAluno] = useState(null);
  const [curso, setCurso] = useState("");

  useEffect(() => {
    const fetchAluno = async () => {
      try {
        const resUser = await axios.get(`http://localhost:8000/users/${id}`);
        setAluno(resUser.data);

        const resAlunoCurso = await axios.get(`http://localhost:8000/aluno_curso`);
        const dados = resAlunoCurso.data.find(ac => ac.user_id === parseInt(id));

        if (dados) {
          const resCurso = await axios.get(`http://localhost:8000/cursos/${dados.id_curso}`);
          setCurso(resCurso.data.nome_curso);
        }
      } catch (err) {
        console.error("Erro ao carregar aluno:", err);
      }
    };

    fetchAluno();
  }, [id]);

  if (!aluno) return <p style={{ padding: "30px" }}>A carregar...</p>;

  return (
    <>
      <Navbar showSearch={false} />

      <div className="perfil-container">
        <div className="perfil-wrapper">
          <div className="perfil-lado-esquerdo">
            <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores")}>
              <FiArrowLeft />
            </button>
            <img src="/default-avatar.png" alt="Foto Perfil" className="foto-perfil" />
            <h2 className="nome">{aluno.nome_user}</h2>
            <p className="funcao">Estudante</p>
          </div>

          <div className="perfil-lado-direito">
            <h2>Informação Pessoal</h2>

            <div className="info-linha">
              <strong>Nome Completo</strong>
              <p>{aluno.nome_user}</p>
            </div>

            <div className="info-linha">
              <strong>Idade</strong>
              <p>{aluno.Idade}</p>
            </div>

            <div className="info-linha">
              <strong>Email</strong>
              <p>{aluno.email}</p>
            </div>

            <div className="info-linha">
              <strong>Contacto</strong>
              <p>{aluno.contacto || "N/A"}</p>
            </div>

            <div className="info-linha">
              <strong>Curso</strong>
              <p>{curso}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VerPerfilAluno;
