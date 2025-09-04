import React, { useCallback, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

import SidebarGestor from "./SidebarGestor";
import Navbar from "../../components/navbar";
import "./verPropostaGestor.css"; // reutiliza o mesmo CSS

const API = "http://localhost:8000";

/* Campo editável memoizado para não perder foco */
const Field = React.memo(function Field({
  name,
  label,
  value,
  onChange,
  full = false,
  textarea = false,
  type = "text",
}) {
  return (
    <div className={`gestor-form-linha ${full ? "gestor-form-linha--full" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {textarea ? (
        <textarea id={name} name={name} value={value} onChange={onChange} />
      ) : (
        <input id={name} name={name} type={type} value={value} onChange={onChange} />
      )}
    </div>
  );
});

const AdicionarPropostaGestor = () => {
  const navigate = useNavigate();

  // guard (apenas Gestor)
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    const ok =
      Number(userData?.roleid) === 3 ||
      (userData?.nome_role || "").toLowerCase().includes("gestor");
    if (!ok) navigate("/login", { replace: true });
  }, [navigate]);

  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const criadoPor = userData?.user_id;

  const [fotoPreview, setFotoPreview] = useState("/assets/img/imagem_proposta.png");
  const [fotoFile, setFotoFile] = useState(null);

  // ⚠️ Mesmos campos do VER/EDITAR (texto)
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    localtrabalho: "",
    prazo_candidatura: "",
    perfil_candidato: "",
    competencias_tecnicas: "",
    email: "",
    contacto: "",
  });

  // Dropdowns (IDs)
  const [departamentos, setDepartamentos] = useState([]);
  const [tiposContrato, setTiposContrato] = useState([]);
  const [softskills, setSoftskills] = useState([]);

  const [id_departamento, setIdDepartamento] = useState("");
  const [id_tipocontrato, setIdTipocontrato] = useState("");
  const [id_softskill, setIdSoftskill] = useState("");

  // Carregar listas para dropdowns (igual ao admin)
  useEffect(() => {
    axios.get(`${API}/tipo_contrato`)
      .then(res => setTiposContrato(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.error("[GET tipo_contrato]", err));

    axios.get(`${API}/competencias_soft_skills`)
      .then(res => setSoftskills(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.error("[GET competencias_soft_skills]", err));

    axios.get(`${API}/departamentos`)
      .then(res => setDepartamentos(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.error("[GET departamentos]", err));
  }, []);

  // validações básicas (iguais às do admin)
  const [errors, setErrors] = useState({
    titulo: "",
    prazo_candidatura: "",
    contacto: "",
    email: ""
  });

  useEffect(() => {
    const novo = { ...errors };

    if (form.titulo && !/^[A-Za-zÀ-ÿ0-9\s.,:;'"()\-_/]+$/.test(form.titulo)) {
      novo.titulo = "O nome da proposta deve conter letras/números válidos.";
    } else novo.titulo = "";

    if (form.contacto && !/^[A-Za-zÀ-ÿ\s]+$/.test(form.contacto)) {
      novo.contacto = "O nome do contacto deve conter apenas letras.";
    } else novo.contacto = "";

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      novo.email = "Email inválido.";
    } else novo.email = "";

    const hoje = new Date();
    const prazo = new Date(form.prazo_candidatura);
    if (form.prazo_candidatura && prazo <= hoje) {
      novo.prazo_candidatura = "A data deve ser posterior a hoje.";
    } else novo.prazo_candidatura = "";

    setErrors(novo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.titulo, form.contacto, form.email, form.prazo_candidatura]);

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

  const validarPreSubmit = () => {
    const temErros = Object.values(errors).some((m) => m);
    if (temErros) return "Há erros por corrigir.";

    if (!form.titulo || !form.descricao || !form.localtrabalho || !form.contacto) {
      return "Preenche todos os campos obrigatórios.";
    }
    if (!id_tipocontrato) return "Seleciona o tipo de contrato.";
    if (!id_departamento) return "Seleciona o departamento.";
    if (!id_softskill) return "Seleciona uma competência soft skill.";
    if (!fotoFile) return "Seleciona uma imagem da proposta.";
    return null;
  };

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      const erro = validarPreSubmit();
      if (erro) {
        Swal.fire({ icon: "warning", title: "Falta informação", text: erro });
        return;
      }

      try {
        // 1) Upload da imagem (igual ao admin)
        const fd = new FormData();
        fd.append("image", fotoFile);
        const uploadRes = await axios.post(`${API}/upload/upload`, fd);
        const filename = uploadRes?.data?.file?.filename;
        if (!filename) throw new Error("Falha no upload da imagem");

        // 2) Criar proposta (igual ao admin: envia ids e photo_path)
        const payload = {
          user_id: criadoPor || 1,           // quem criou
          use_user_id: criadoPor || 1,       // compatibilidade com backend do admin
          id_tipoproposta: 1,                // (se o backend usa este valor fixo)
          id_tipocontrato,                   // ▼ ids vindos dos dropdowns
          id_departamento,
          id_softskill,
          titulo: form.titulo,
          localtrabalho: form.localtrabalho,
          descricao: form.descricao,
          contactoentrevista: form.contacto, // igual ao admin
          validada: true,                    // segue padrão do admin
          photo_path: filename,              // nome do ficheiro enviado no upload
          prazo_candidatura: form.prazo_candidatura,
          competencias_tecnicas: form.competencias_tecnicas,
          email: form.email
        };

        const result = await axios.post(`${API}/propostas`, payload);

        if (result.status >= 200 && result.status < 300) {
          await Swal.fire({
            icon: "success",
            title: "Proposta criada!",
            timer: 1200,
            showConfirmButton: false,
          });
          navigate("/gestor", { replace: true });
          return;
        }
        throw new Error("Resposta inesperada");
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: "error",
          title: "Não foi possível criar",
          text: "Tenta novamente.",
        });
      }
    },
    [fotoFile, form, navigate, id_tipocontrato, id_departamento, id_softskill, criadoPor]
  );

  return (
    <div className="gestor-proposta-page">
      {/* sem autofocus no input da navbar */}
      <Navbar placeholder="Adicionar Proposta" autoFocus={false} />
      <SidebarGestor activePage="gestor" />

      <div className="gestor-proposta-main no-padding">
        {/* Preview da imagem */}
        <div className="gestor-foto-preview" style={{ backgroundImage: `url('${fotoPreview}')` }}>
          {!fotoPreview && (
            <div className="gestor-foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Sem imagem</span>
            </div>
          )}
        </div>

        {/* Botão upload estilizado */}
        <div className="gestor-proposta-actionsbar" style={{ justifyContent: "flex-start", marginTop: "10px" }}>
          <label htmlFor="file-upload" className="gestor-btn-upload">Escolher Foto</label>
          <input id="file-upload" type="file" accept="image/*" onChange={onChangeFile} style={{ display: "none" }} />
        </div>

        {/* Formulário — mesmos campos do Ver/Editar + dropdowns da BD */}
        <form className="gestor-formulario-proposta" onSubmit={handleSubmit}>
          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "4px 0 8px", color: "#344767" }}>Informação Geral</h4>
          </div>

          <Field name="titulo" label="Nome da Proposta" value={form.titulo} onChange={onChangeGeneric} full />
          <Field name="descricao" label="Descrição" value={form.descricao} onChange={onChangeGeneric} textarea full />

          {/* Departamento (dropdown) */}
          <div className="gestor-form-linha">
            <label htmlFor="id_departamento">Departamento</label>
            <select
              id="id_departamento"
              value={id_departamento}
              onChange={(e) => setIdDepartamento(e.target.value)}
              className="gestor-input"
            >
              <option value="">Selecione um departamento</option>
              {departamentos.map((dep) => (
                <option key={dep.id_departamento} value={dep.id_departamento}>
                  {dep.nome_departamento}
                </option>
              ))}
            </select>
          </div>

          {/* Tipo de Contrato (dropdown) */}
          <div className="gestor-form-linha">
            <label htmlFor="id_tipocontrato">Tipo de Contrato</label>
            <select
              id="id_tipocontrato"
              value={id_tipocontrato}
              onChange={(e) => setIdTipocontrato(e.target.value)}
              className="gestor-input"
            >
              <option value="">Selecione um tipo de contrato</option>
              {tiposContrato.map((tipo) => (
                <option key={tipo.id_tipocontrato} value={tipo.id_tipocontrato}>
                  {tipo.tipocontrato}
                </option>
              ))}
            </select>
          </div>

          <Field name="localtrabalho" label="Local de Trabalho" value={form.localtrabalho} onChange={onChangeGeneric} />
          <Field
            name="prazo_candidatura"
            label="Prazo para Candidaturas"
            type="date"
            value={form.prazo_candidatura}
            onChange={onChangeGeneric}
          />

          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "16px 0 8px", color: "#344767" }}>Requisitos</h4>
          </div>

          <Field
            name="perfil_candidato"
            label="Perfil do Candidato"
            value={form.perfil_candidato}
            onChange={onChangeGeneric}
            textarea
            full
          />
          <Field
            name="competencias_tecnicas"
            label="Competências Técnicas"
            value={form.competencias_tecnicas}
            onChange={onChangeGeneric}
            textarea
            full
          />

          {/* Soft skills (dropdown) */}
          <div className="gestor-form-linha gestor-form-linha--full">
            <label htmlFor="id_softskill">Competências Soft Skills</label>
            <select
              id="id_softskill"
              value={id_softskill}
              onChange={(e) => setIdSoftskill(e.target.value)}
              className="gestor-input"
            >
              <option value="">Selecione uma opção</option>
              {softskills.map((s) => (
                <option key={s.id_competencia_skill} value={s.id_competencia_skill}>
                  {s.nome_competencia_skill}
                </option>
              ))}
            </select>
          </div>

          <div className="gestor-form-linha gestor-form-linha--full">
            <h4 style={{ margin: "16px 0 8px", color: "#344767" }}>Empresa & Contactos</h4>
          </div>

          <Field name="Nome" label="Nome" value={form.contacto} onChange={onChangeGeneric} />
          <Field name="email" label="Email de Contacto" type="email" value={form.email} onChange={onChangeGeneric} />

          {/* Botões (pequenos à direita) */}
          <div className="gestor-form-linha gestor-form-linha--full g-actions-bottom-right">
            <button type="button" className="gestor-btn-small btn-secondary" onClick={() => navigate(-1)}>
              Cancelar
            </button>
            <button type="submit" className="gestor-btn-small btn-primary">
              Criar proposta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdicionarPropostaGestor;
