// src/pages/gestor/VerPropostaGestor.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import SidebarGestor from "./SidebarGestor";
import Navbar from "../../components/navbar";
import "./verPropostaGestor.css";

const VerPropostaGestor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [proposta, setProposta] = useState(null);

  // ✅ Só gestores (roleid = 3) entram
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    const roleId = Number(userData?.roleid);
    const roleName = (userData?.nome_role || "").toLowerCase();
    if (!(roleId === 3 || roleName.includes("gestor"))) {
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Buscar proposta
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`http://localhost:8000/propostas/${id}`);
        setProposta(res.data);
      } catch (error) {
        console.error("Erro ao buscar proposta:", error);
      }
    })();
  }, [id]);

  const fotoUrl = useMemo(() => {
    if (!proposta?.photo_path) return "/assets/img/imagem_proposta.png";
    return `http://localhost:8000/uploads/${encodeURIComponent(proposta.photo_path)}`;
  }, [proposta]);

  if (!proposta) return <div>Carregando proposta...</div>;

  // helper de linha read-only
  const Field = ({ label, value, full = false, textarea = false }) => {
    if (value === null || value === undefined || value === "") return null;
    return (
      <div className={`gestor-form-linha ${full ? "gestor-form-linha--full" : ""}`}>
        <label>{label}</label>
        {textarea ? (
          <textarea readOnly value={String(value)} />
        ) : (
          <input type="text" readOnly value={String(value)} />
        )}
      </div>
    );
  };

  return (
    <div className="gestor-proposta-page">
      <Navbar placeholder="Proposta" />
      <SidebarGestor activePage="gestor" />

      <div className="gestor-proposta-main no-padding">
        {/* Banner */}
        <div className="gestor-foto-preview" style={{ backgroundImage: `url('${fotoUrl}')` }}>
          {!proposta.photo_path && (
            <div className="gestor-foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Sem imagem</span>
            </div>
          )}
        </div>

        {/* ===== Informação Geral ===== */}
        <div className="gestor-formulario-proposta">
          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "4px 0 8px", color: "#344767" }}>Informação Geral</h4>
          </div>

          <Field label="Nome da Proposta" value={proposta.titulo} full />
          <Field label="Descrição" value={proposta.descricao} textarea full />
          <Field label="Categoria" value={proposta.categoria} />
          <Field label="Departamento" value={proposta.nome_departamento} />
          <Field label="Tipo de Contrato" value={proposta.tipo_contrato} />
          <Field label="Regime/Modalidade" value={proposta.regime || proposta.modalidade} />
          <Field label="Local de Trabalho" value={proposta.localtrabalho} />
          <Field label="Duração" value={proposta.duracao || proposta.periodo_estagio || proposta.periodo || ""} />
          <Field label="Remuneração" value={proposta.remuneracao || proposta.bolsa} />
          <Field
            label="Prazo para Candidaturas"
            value={proposta.prazo_candidatura ? String(proposta.prazo_candidatura).slice(0, 10) : ""}
          />

          {/* ===== Requisitos ===== */}
          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "16px 0 8px", color: "#344767" }}>Requisitos</h4>
          </div>

          <Field label="Perfil do Candidato" value={proposta.perfil_candidato} textarea full />
          <Field label="Competências Técnicas" value={proposta.competencias_tecnicas} textarea full />
          <Field label="Competências Soft Skills" value={proposta.nome_softskill || proposta.softskills} textarea full />
          <Field label="Requisitos Adicionais" value={proposta.requisitos || proposta.requisitos_adicionais} textarea full />

          {/* ===== Empresa & Contactos ===== */}
          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "16px 0 8px", color: "#344767" }}>Empresa & Contactos</h4>
          </div>

          <Field label="Empresa" value={proposta.nome_empresa || proposta.nome_user} />
          <Field label="Email da Empresa" value={proposta.email_empresa || proposta.email_empresa_contacto} />
          <Field label="Contacto" value={proposta.contactoentrevista || proposta.contacto} />
          <Field label="Email de Contacto" value={proposta.email} />
          <Field label="Telefone" value={proposta.telefone || proposta.telemovel} />
          <Field label="Website" value={proposta.website || proposta.site} />
          <Field label="Morada" value={proposta.morada || proposta.morada_empresa} full />
        </div>

        {/* Ações */}
        <div className="gestor-proposta-actionsbar">
          <button onClick={() => navigate(-1)} aria-label="Voltar" className="gestor-voltar-btn">
            ← Voltar
          </button>
          <button
            onClick={() => navigate(`/gestor/editar-proposta/${id}`)}
            aria-label="Editar"
            className="gestor-edit-btn"
          >
            ✎ Editar
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerPropostaGestor;
