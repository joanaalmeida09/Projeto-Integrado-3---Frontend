import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarEstudante from "./SidebarEstudante";
import axios from "axios";
import "./verPropostaEstudante.css";

const VerPropostaEstudante = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [proposta, setProposta] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData || userData.nome_role !== "Aluno/Ex-Aluno") {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const fetchProposta = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/propostas/${id}`);
        setProposta(res.data);
      } catch (error) {
        console.error("Erro ao buscar proposta:", error);
      }
    };

    fetchProposta();
  }, [id]);

  if (!proposta) return <div>Carregando proposta...</div>;

  return (
    <div className="student-page">
      {/* Navbar */}
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <img src="/assets/img/logo.png" alt="FinderJob Logo" className="admin-logo" />
          <div className="search-bar">
            <input type="text" placeholder="Procurar algo..." disabled />
          </div>
        </div>
        <div className="admin-navbar-right">
          <img
            src="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
            alt="Avatar"
            className="avatar-img"
          />
        </div>
      </nav>

      {/* Sidebar */}
      <SidebarEstudante activePage="propostas" />

      <div className="main-content no-padding">
        {/* Imagem da proposta */}
        <div
          className="foto-preview"
          style={{
            backgroundImage: proposta.photo_path
              ? `url(http://localhost:8000/uploads/${proposta.photo_path})`
              : "url('/assets/img/imagem_proposta.png')",
          }}
        >
          {!proposta.photo_path && (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Sem imagem</span>
            </div>
          )}
        </div>

        <div className="formulario-proposta">
          {[
            { label: "Nome da Proposta", value: proposta.titulo },
            { label: "Descrição", value: proposta.descricao },
            { label: "Perfil do Candidato", value: proposta.perfil_candidato },
            { label: "Tipo de Contrato", value: proposta.tipo_contrato },
            { label: "Local de Trabalho", value: proposta.local_trabalho },
            { label: "Prazo para Candidaturas", value: proposta.prazo_candidatura },
            { label: "Competências Técnicas", value: proposta.competencias_tecnicas },
            { label: "Competências Softskills", value: proposta.competencias_softskills },
          ].map((field, i) => (
            <div className="form-linha" key={i}>
              <label>{field.label}</label>
              <input type="text" value={field.value} readOnly />
            </div>
          ))}

          <h5 className="mt-4">Contacto para Entrevista</h5>
          <div className="form-linha">
            <label>Nome</label>
            <input type="text" value={proposta.nome_contacto} readOnly />
          </div>
          <div className="form-linha">
            <label>Email</label>
            <input type="text" value={proposta.email_contacto} readOnly />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerPropostaEstudante;
