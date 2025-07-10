import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarEstudante from "./SidebarEstudante";
import axios from "axios";
import Navbar from "../../components/navbar";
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
      <Navbar placeholder="Proposta" />

      <SidebarEstudante activePage="propostas" />

      <div className="main-content no-padding">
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
            { label: "Tipo de Contrato", value: proposta.tipo_contrato_nome || "N/A" }, // Vem do JOIN
            { label: "Local de Trabalho", value: proposta.localtrabalho },
            { label: "Prazo para Candidaturas", value: proposta.prazo_candidatura?.slice(0, 10) },
            { label: "Competências Técnicas", value: proposta.competencias_tecnicas },
            // { label: "Competências Softskills", value: proposta.competencias_softskills }, // ⚠️ Remover ou criar no DB
          ].map((field, i) => (
            <div className="form-linha" key={i}>
              <label>{field.label}</label>
              <input type="text" value={field.value} readOnly />
            </div>
          ))}

          <h5 className="mt-4">Contacto para Entrevista</h5>
          <div className="form-linha">
            <label>Contacto</label>
            <input type="text" value={proposta.contactoentrevista} readOnly />
          </div>
          <div className="form-linha">
            <label>Email</label>
            <input type="text" value={proposta.email} readOnly />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerPropostaEstudante;
