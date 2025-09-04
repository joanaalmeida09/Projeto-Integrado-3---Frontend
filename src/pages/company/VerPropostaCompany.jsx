import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarCompany from "./SidebarCompany";
import axios from "axios";
import Navbar from "../../components/navbar";
import "../company/verPropostaCompany.css";

const VerPropostaCompany = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [proposta, setProposta] = useState(null);
  const [role, setRole] = useState(null);

  // guarda estilo partilhado dos botões
  const btnStyle = {
    backgroundColor: "#3d5278",
    color: "#fff",
    padding: "0.5rem 1.2rem",
    fontWeight: 600,
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  };

  // Validação simples de role
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    const r = userData?.nome_role;
    setRole(r || null);
    if (!userData || (r !== "Empresas" && r !== "Administrador")) {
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

  const canEdit = role === "Empresas" || role === "Administrador";

  return (
    <div className="student-page">
      <Navbar placeholder="Proposta" />
      <SidebarCompany activePage="propostas" />

      <div className="main-content no-padding">
        {/* Banner / imagem */}
        <div
          className="foto-preview"
          style={{
            backgroundImage: proposta.photo_path
              ? `url(http://localhost:8000/uploads/${encodeURIComponent(proposta.photo_path)})`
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

        {/* Conteúdo */}
        <div className="formulario-proposta">
          {[
            { label: "Nome da Proposta", value: proposta.titulo },
            { label: "Descrição", value: proposta.descricao },
            { label: "Perfil do Candidato", value: proposta.perfil_candidato || "N/A" },
            { label: "Tipo de Contrato", value: proposta.tipo_contrato || "N/A" },
            { label: "Local de Trabalho", value: proposta.localtrabalho },
            { label: "Prazo para Candidaturas", value: proposta.prazo_candidatura?.slice(0, 10) },
            { label: "Competências Técnicas", value: proposta.competencias_tecnicas },
          ].map((field, i) => (
            <div className="form-linha" key={i}>
              <label>{field.label}</label>
              <input type="text" value={field.value ?? ""} readOnly />
            </div>
          ))}

          <h5 className="mt-4">Contacto para Entrevista</h5>
          <div className="form-linha">
            <label>Contacto</label>
            <input type="text" value={proposta.contactoentrevista ?? ""} readOnly />
          </div>
          <div className="form-linha">
            <label>Email</label>
            <input type="text" value={proposta.email ?? ""} readOnly />
          </div>
        </div>

        {/* AÇÕES */}
        <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", padding: "0 3rem 2rem" }}>
          <button
            onClick={() => navigate("/empresa")}
            aria-label="Voltar à Página Inicial"
            style={btnStyle}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#2f4164")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#3d5278")}
          >
            ← Voltar
          </button>

          {canEdit && (
            <button
              onClick={() => navigate(`/empresa/editar-proposta/${id}`)}
              aria-label="Editar Proposta"
              style={btnStyle}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#2f4164")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#3d5278")}
            >
              Editar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerPropostaCompany;
