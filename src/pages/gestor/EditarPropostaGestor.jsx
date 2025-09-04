import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

import SidebarGestor from "./SidebarGestor";
import Navbar from "../../components/navbar";
import "./verPropostaGestor.css";

const API = "http://localhost:8000";

const Field = React.memo(function Field({
  name, label, value, onChange, full = false, textarea = false, type = "text",
}) {
  return (
    <div className={`gestor-form-linha ${full ? "gestor-form-linha--full" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {textarea
        ? <textarea id={name} name={name} value={value} onChange={onChange} />
        : <input id={name} name={name} type={type} value={value} onChange={onChange} />
      }
    </div>
  );
});

const EditarPropostaGestor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // guard
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    const ok = Number(userData?.roleid) === 3 || (userData?.nome_role || "").toLowerCase().includes("gestor");
    if (!ok) navigate("/login", { replace: true });
  }, [navigate]);

  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const userId = userData?.user_id;

  const [loading, setLoading] = useState(true);
  const [fotoPreview, setFotoPreview] = useState("/assets/img/imagem_proposta.png");
  const [fotoFile, setFotoFile] = useState(null);

  const [form, setForm] = useState({
    titulo: "", descricao: "", nome_departamento: "", tipo_contrato: "",
    localtrabalho: "", prazo_candidatura: "",
    perfil_candidato: "", competencias_tecnicas: "", softskills: "",
    contacto: "", email: "",
  });

  useEffect(() => {
    (async () => {
      try {
        const r = await axios.get(`${API}/propostas/${id}`);
        const p = r.data || {};
        setForm({
          titulo: p.titulo || "",
          descricao: p.descricao || "",
          nome_departamento: p.nome_departamento || "",
          tipo_contrato: p.tipo_contrato || "",
          localtrabalho: p.localtrabalho || "",
          prazo_candidatura: p.prazo_candidatura ? String(p.prazo_candidatura).slice(0, 10) : "",
          perfil_candidato: p.perfil_candidato || "",
          competencias_tecnicas: p.competencias_tecnicas || "",
          softskills: p.nome_softskill || p.softskills || "",
          contacto: p.contactoentrevista || p.contacto || "",
          email: p.email || "",
        });
        if (p.photo_path) setFotoPreview(`${API}/uploads/${encodeURIComponent(p.photo_path)}`);
      } catch (e) {
        console.error(e);
        Swal.fire({ icon: "error", title: "Falha ao carregar a proposta" });
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const onChangeGeneric = useCallback((e) => {
    const { name, value } = e.target;
    setForm((f) => (f[name] === value ? f : { ...f, [name]: value }));
  }, []);

  const onChangeFile = useCallback((e) => {
    const file = e.target.files?.[0] || null;
    setFotoFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setFotoPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    try {
      let result;
      if (fotoFile) {
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v ?? ""));
        fd.append("photo", fotoFile);
        fd.append("use_user_id", String(userId || ""));  // <<<<<<<< envia o ator
        result = await axios.put(`${API}/propostas/${id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        result = await axios.put(`${API}/propostas/${id}`, {
          ...form,
          use_user_id: userId,                              // <<<<<<<< envia o ator
        });
      }

      if (result.status >= 200 && result.status < 300) {
        await Swal.fire({ icon: "success", title: "Guardado!", timer: 1200, showConfirmButton: false });
        navigate("/gestor", { replace: true });
        return;
      }
      throw new Error("Resposta inesperada");
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: "error", title: "Não foi possível guardar", text: "Tenta novamente." });
    }
  }, [fotoFile, form, id, navigate, userId]);

  if (loading) return <div>Carregando…</div>;

  return (
    <div className="gestor-proposta-page">
      <Navbar placeholder="Editar Proposta" autoFocus={false} />
      <SidebarGestor activePage="gestor" />

      <div className="gestor-proposta-main no-padding">
        <div className="gestor-foto-preview" style={{ backgroundImage: `url('${fotoPreview}')` }}>
          {!fotoPreview && (
            <div className="gestor-foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Sem imagem</span>
            </div>
          )}
        </div>

        <div className="gestor-proposta-actionsbar" style={{ justifyContent: "flex-start", marginTop: "10px" }}>
          <label htmlFor="file-upload" className="gestor-btn-upload">Escolher Foto</label>
          <input id="file-upload" type="file" accept="image/*" onChange={onChangeFile} style={{ display: "none" }} />
        </div>

        <form className="gestor-formulario-proposta" onSubmit={handleSubmit}>
          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "4px 0 8px", color: "#344767" }}>Informação Geral</h4>
          </div>

          <Field name="titulo" label="Nome da Proposta" value={form.titulo} onChange={onChangeGeneric} full />
          <Field name="descricao" label="Descrição" value={form.descricao} onChange={onChangeGeneric} textarea full />
          <Field name="nome_departamento" label="Departamento" value={form.nome_departamento} onChange={onChangeGeneric} />
          <Field name="tipo_contrato" label="Tipo de Contrato" value={form.tipo_contrato} onChange={onChangeGeneric} />
          <Field name="localtrabalho" label="Local de Trabalho" value={form.localtrabalho} onChange={onChangeGeneric} />
          <Field name="prazo_candidatura" label="Prazo para Candidaturas" type="date" value={form.prazo_candidatura} onChange={onChangeGeneric} />

          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "16px 0 8px", color: "#344767" }}>Requisitos</h4>
          </div>

          <Field name="perfil_candidato" label="Perfil do Candidato" value={form.perfil_candidato} onChange={onChangeGeneric} textarea full />
          <Field name="competencias_tecnicas" label="Competências Técnicas" value={form.competencias_tecnicas} onChange={onChangeGeneric} textarea full />
          <Field name="softskills" label="Competências Soft Skills" value={form.softskills} onChange={onChangeGeneric} textarea full />

          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "16px 0 8px", color: "#344767" }}>Empresa & Contactos</h4>
          </div>

          <Field name="contacto" label="Contacto" value={form.contacto} onChange={onChangeGeneric} />
          <Field name="email" label="Email de Contacto" type="email" value={form.email} onChange={onChangeGeneric} />

          <div className="gestor-form-linha gestor-form-linha--full g-actions-bottom-right">
            <button type="button" className="gestor-btn-small btn-secondary" onClick={() => navigate(-1)}>
              Cancelar
            </button>
            <button type="submit" className="gestor-btn-small btn-primary">
              Guardar alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditarPropostaGestor;
