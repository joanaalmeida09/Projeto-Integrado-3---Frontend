import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarCompany from "./SidebarCompany";
import Navbar from "../../components/navbar";
import axios from "axios";
import Swal from "sweetalert2";
import "./adicionarPropostaCompany.css"; // podes manter
import "../company/verPropostaCompany.css"; // onde vamos colocar .btn-dark (ver CSS abaixo)

const EditarPropostaCompany = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [fotoPreview, setFotoPreview] = useState(null);
  const [nomeproposta, setNomeproposta] = useState("");
  const [descricao, setDescricao] = useState("");
  const [tipocontrato, setTipocontrato] = useState("");
  const [localtrabalho, setLocaltrabalho] = useState("");
  const [prazo, setPrazo] = useState("");
  const [tecnicas, setTecnicas] = useState("");
  const [softskills, setSoftskills] = useState([]);
  const [softskillSelecionada, setSoftskillSelecionada] = useState("");
  const [nomeEntrevista, setNomeEntrevista] = useState("");
  const [email, setEmail] = useState("");
  const [tiposContrato, setTiposContrato] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  const [departamento, setDepartamento] = useState("");

  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  // guard de role
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData") || "null");
    const role = userData?.nome_role;
    if (!userData || (role !== "Empresas" && role !== "Administrador")) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    axios.get("http://localhost:8000/tipo_contrato").then(res => setTiposContrato(res.data)).catch(console.error);
    axios.get("http://localhost:8000/competencias_soft_skills").then(res => setSoftskills(res.data)).catch(console.error);
    axios.get("http://localhost:8000/departamentos").then(res => setDepartamentos(res.data)).catch(console.error);

    axios.get(`http://localhost:8000/propostas/${id}`).then(res => {
      const d = res.data;
      setNomeproposta(d.titulo || "");
      setDescricao(d.descricao || "");
      setTipocontrato(d.id_tipocontrato || "");
      setLocaltrabalho(d.localtrabalho || "");
      setPrazo(d.prazo_candidatura ? d.prazo_candidatura.slice(0, 10) : "");
      setTecnicas(d.competencias_tecnicas || "");
      setNomeEntrevista(d.contactoentrevista || "");
      setEmail(d.email || "");
      setDepartamento(d.id_departamento || "");
      setSoftskillSelecionada(d.id_softskill || "");
      // ✅ encode para nomes de ficheiro com espaços e mostrar com <img>
      setFotoPreview(
        d.photo_path ? `http://localhost:8000/uploads/${encodeURIComponent(d.photo_path)}` : null
      );
    }).catch(console.error);
  }, [id]);

  const validateField = (field, value) => {
    const today = new Date(); today.setHours(0,0,0,0);
    const copy = { ...errors };
    switch (field) {
      case "nomeproposta":
        copy.nomeproposta = /^[A-Za-zÀ-ÿ\s]+$/.test(value) ? "" : "Apenas letras são permitidas.";
        break;
      case "nomeEntrevista":
        copy.nomeEntrevista = /^[A-Za-zÀ-ÿ\s]+$/.test(value) ? "" : "Nome inválido.";
        break;
      case "email":
        copy.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Email inválido.";
        break;
      case "prazo":
        const p = new Date(value); p.setHours(0,0,0,0);
        copy.prazo = value && p <= today ? "Data deve ser futura." : "";
        break;
      default:
        break;
    }
    setErrors(copy);
  };

  const handleAtualizar = async () => {
    const temErro = Object.values(errors).some(Boolean);
    if (temErro) return Swal.fire("Corrige os erros antes de submeter.", "", "warning");

    if (!nomeproposta || !descricao || !tipocontrato || !localtrabalho || !nomeEntrevista) {
      return Swal.fire("Preenche todos os campos obrigatórios.", "", "warning");
    }

    try {
      const file = fileInputRef.current?.files?.[0];
      let filename;

      if (file) {
        const formData = new FormData();
        formData.append("image", file);
        const uploadRes = await axios.post("http://localhost:8000/upload/upload", formData);
        filename = uploadRes.data?.file?.filename;
      }

      await axios.put(`http://localhost:8000/propostas/${id}`, {
        id_tipocontrato: tipocontrato,
        titulo: nomeproposta,
        localtrabalho,
        descricao,
        contactoentrevista: nomeEntrevista,
        photo_path: filename || undefined, // não envias -> mantém a anterior
        prazo_candidatura: prazo || null,
        competencias_tecnicas: tecnicas || null,
        email: email || null,
        id_departamento: departamento || null,
        id_softskill: softskillSelecionada || null,
      });

      await Swal.fire({
        icon: "success",
        title: "Proposta atualizada!",
        text: "As alterações foram guardadas com sucesso.",
        timer: 1300,
        showConfirmButton: false,
      });

      navigate("/empresa");
    } catch (error) {
      console.error("Erro ao atualizar proposta:", error);
      Swal.fire("Erro ao atualizar proposta.", "", "error");
    }
  };

  return (
    <div className="company-page">
      <Navbar />
      <SidebarCompany activePage="propostas" />

      <div className="main-content no-padding">
        {/* Foto (com <img>) */}
        <div className="foto-preview" onClick={() => fileInputRef.current?.click()}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => setFotoPreview(reader.result);
              reader.readAsDataURL(file);
            }}
            style={{ display: "none" }}
          />
          {fotoPreview ? (
            <img
              src={fotoPreview}
              alt="Pré-visualização"
              className="w-100 h-100"
              style={{ objectFit: "cover", display: "block" }}
            />
          ) : (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Adicionar / Trocar Foto</span>
            </div>
          )}
        </div>

        {/* Form */}
        <div className="formulario-proposta">
          <div className="form-linha">
            <label>Nome da Proposta</label>
            <input
              type="text"
              value={nomeproposta}
              onChange={(e) => { setNomeproposta(e.target.value); validateField("nomeproposta", e.target.value); }}
            />
            {errors.nomeproposta && <span className="erro">{errors.nomeproposta}</span>}
          </div>

          <div className="form-linha">
            <label>Descrição</label>
            <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Departamento</label>
            <select value={departamento} onChange={(e) => setDepartamento(e.target.value)}>
              <option value="">Selecione um departamento</option>
              {departamentos.map(dep => (
                <option key={dep.id_departamento} value={dep.id_departamento}>{dep.nome_departamento}</option>
              ))}
            </select>
          </div>

          <div className="form-linha">
            <label>Tipo de Contrato</label>
            <select value={tipocontrato} onChange={(e) => setTipocontrato(e.target.value)}>
              <option value="">Selecione um tipo de contrato</option>
              {tiposContrato.map(tipo => (
                <option key={tipo.id_tipocontrato} value={tipo.id_tipocontrato}>{tipo.tipocontrato}</option>
              ))}
            </select>
          </div>

          <div className="form-linha">
            <label>Local de Trabalho</label>
            <input type="text" value={localtrabalho} onChange={(e) => setLocaltrabalho(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Prazo para Candidaturas</label>
            <input
              type="date"
              value={prazo}
              onChange={(e) => { setPrazo(e.target.value); validateField("prazo", e.target.value); }}
            />
            {errors.prazo && <span className="erro">{errors.prazo}</span>}
          </div>

          <div className="form-linha">
            <label>Competências Técnicas</label>
            <textarea value={tecnicas} onChange={(e) => setTecnicas(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <select value={softskillSelecionada} onChange={(e) => setSoftskillSelecionada(e.target.value)}>
              <option value="">Selecione uma opção</option>
              {softskills.map(skill => (
                <option key={skill.id_competencia_skill} value={skill.id_competencia_skill}>
                  {skill.nome_competencia_skill}
                </option>
              ))}
            </select>
          </div>

          <h4 style={{ color: "#3d5278", marginTop: "1rem" }}>Contacto para Entrevista</h4>

          <div className="form-linha">
            <label>Nome</label>
            <input
              type="text"
              value={nomeEntrevista}
              onChange={(e) => { setNomeEntrevista(e.target.value); validateField("nomeEntrevista", e.target.value); }}
            />
            {errors.nomeEntrevista && <span className="erro">{errors.nomeEntrevista}</span>}
          </div>

          <div className="form-linha">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); validateField("email", e.target.value); }}
            />
            {errors.email && <span className="erro">{errors.email}</span>}
          </div>

          <div className="botoes-form" style={{ display: "flex", gap: 10 }}>
            <button className="btn-dark" onClick={() => navigate(-1)}>Voltar</button>
            <button className="btn-dark" onClick={handleAtualizar}>Guardar Alterações</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditarPropostaCompany;
