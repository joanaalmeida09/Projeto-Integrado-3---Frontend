import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import "./Proposta.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import axios from 'axios';

const EditarProposta = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [fotoPreview, setFotoPreview] = useState(null);
  const [nomeproposta, setnomeproposta] = useState("");
  const [descricao, setdescricao] = useState("");
  const [tipocontrato, settipocontrato] = useState("");
  const [localtrabalho, setlocaltrabalho] = useState("");
  const [prazocandidaturas, setprazocandidaturas] = useState("");
  const [competenciastecnicas, setcompetenciastecnicas] = useState("");
  const [softskills, setSoftskills] = useState([]);
  const [softskillSelecionada, setSoftskillSelecionada] = useState("");
  const [nomeentrevista, setnomeentrevista] = useState("");
  const [email, setemail] = useState("");
  const [tiposContrato, settiposContrato] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  const [departamentoSelecionado, setDepartamentoSelecionado] = useState("");
  const [errors, setErrors] = useState({});

  const fileInputRef = useRef(null);

  useEffect(() => {
    axios.get("http://localhost:8000/tipo_contrato").then(res => settiposContrato(res.data));
    axios.get("http://localhost:8000/competencias_soft_skills").then(res => setSoftskills(res.data));
    axios.get("http://localhost:8000/departamentos").then(res => setDepartamentos(res.data));

    axios.get(`http://localhost:8000/propostas/${id}`).then(res => {
      const data = res.data;
      setnomeproposta(data.titulo);
      setdescricao(data.descricao);
      settipocontrato(data.id_tipocontrato);
      setlocaltrabalho(data.localtrabalho);
      setprazocandidaturas(data.prazo_candidatura);
      setcompetenciastecnicas(data.competencias_tecnicas);
      setnomeentrevista(data.contactoentrevista);
      setemail(data.email);
      setDepartamentoSelecionado(data.id_departamento);
      setSoftskillSelecionada(data.id_softskill || '');
      setFotoPreview(data.photo_path ? `http://localhost:8000/uploads/${data.photo_path}` : null);
    });
  }, [id]);

  const validateField = (field, value) => {
    const today = new Date();
    const errorsCopy = { ...errors };

    switch (field) {
      case "nomeproposta":
        errorsCopy.nomeproposta = /^[A-Za-zÀ-ÿ\s]+$/.test(value) ? "" : "Apenas letras são permitidas.";
        break;
      case "nomeentrevista":
        errorsCopy.nomeentrevista = /^[A-Za-zÀ-ÿ\s]+$/.test(value) ? "" : "Nome inválido.";
        break;
      case "email":
        errorsCopy.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Email inválido.";
        break;
      case "prazocandidaturas":
        const prazo = new Date(value);
        errorsCopy.prazocandidaturas = prazo > today ? "" : "Data deve ser futura.";
        break;
      default:
        break;
    }

    setErrors(errorsCopy);
  };

  const handleAtualizar = async () => {
    const temErro = Object.values(errors).some(e => e);
    if (temErro) return alert("Corrige os erros antes de submeter.");

    try {
      const file = fileInputRef.current?.files?.[0];
      let filename = null;

      if (file) {
        const formData = new FormData();
        formData.append("image", file);
        const uploadRes = await axios.post("http://localhost:8000/upload/upload", formData);
        filename = uploadRes.data?.file?.filename;
      }

      await axios.put(`http://localhost:8000/propostas/${id}`, {
        user_id: 1,
        use_user_id: 1,
        id_tipoproposta: 1,
        id_tipocontrato: tipocontrato,
        titulo: nomeproposta,
        localtrabalho,
        descricao,
        contactoentrevista: nomeentrevista,
        validada: true,
        photo_path: filename || undefined,
        prazo_candidatura: prazocandidaturas,
        competencias_tecnicas: competenciastecnicas,
        email,
        id_departamento: departamentoSelecionado,
        id_softskill: softskillSelecionada
      });

      alert("Proposta atualizada com sucesso!");
      navigate("/admin");
    } catch (error) {
      console.error("Erro ao atualizar proposta:", error);
      alert("Erro ao atualizar proposta.");
    }
  };

  return (
    <div className="admin-page">
      <Navbar />
      <SidebarAdmin activePage="editar-proposta" />
      <div className="main-content no-padding">
        <div className="foto-preview" onClick={() => document.getElementById('input-foto').click()}>
          <input ref={fileInputRef} id="input-foto" type="file" accept="image/*" style={{ display: 'none' }} onChange={e => {
            const file = e.target.files[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = () => setFotoPreview(reader.result);
              reader.readAsDataURL(file);
            }
          }} />
          {fotoPreview ? <img src={fotoPreview} alt="Pré-visualização" className="w-100 h-100" style={{ objectFit: 'cover' }} /> :
            <div className="foto-placeholder"><i className="bi bi-image"></i><span>Adicionar Foto</span></div>}
        </div>

        <div className="formulario-proposta">
          <div className="form-linha">
            <label>Nome da Proposta</label>
            <input type="text" value={nomeproposta} onChange={e => { setnomeproposta(e.target.value); validateField("nomeproposta", e.target.value); }} />
            {errors.nomeproposta && <span className="erro">{errors.nomeproposta}</span>}
          </div>

          <div className="form-linha"><label>Descrição</label><textarea value={descricao} onChange={e => setdescricao(e.target.value)} /></div>

          <div className="form-linha">
            <label>Departamento</label>
            <select value={departamentoSelecionado} onChange={e => setDepartamentoSelecionado(e.target.value)}>
              <option value="">Selecione um departamento</option>
              {departamentos.map(dep => (
                <option key={dep.id_departamento} value={dep.id_departamento}>{dep.nome_departamento}</option>
              ))}
            </select>
          </div>

          <div className="form-linha">
            <label>Tipo de Contrato</label>
            <select value={tipocontrato} onChange={e => settipocontrato(e.target.value)}>
              <option value="">Selecione um tipo de contrato</option>
              {tiposContrato.map(tipo => (
                <option key={tipo.id_tipocontrato} value={tipo.id_tipocontrato}>{tipo.tipocontrato}</option>
              ))}
            </select>
          </div>

          <div className="form-linha"><label>Local de Trabalho</label><input type="text" value={localtrabalho} onChange={e => setlocaltrabalho(e.target.value)} /></div>

          <div className="form-linha">
            <label>Prazo para Candidaturas</label>
            <input type="date" value={prazocandidaturas} onChange={e => { setprazocandidaturas(e.target.value); validateField("prazocandidaturas", e.target.value); }} />
            {errors.prazocandidaturas && <span className="erro">{errors.prazocandidaturas}</span>}
          </div>

          <div className="form-linha"><label>Competências Técnicas</label><textarea value={competenciastecnicas} onChange={e => setcompetenciastecnicas(e.target.value)} /></div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <select value={softskillSelecionada} onChange={e => setSoftskillSelecionada(e.target.value)}>
              <option value="">Selecione uma opção</option>
              {softskills.map(skill => (
                <option key={skill.id_competencia_skill} value={skill.id_competencia_skill}>{skill.nome_competencia_skill}</option>
              ))}
            </select>
          </div>

          <h4 style={{ color: "#3d5278", marginTop: "1rem" }}>Contacto para Entrevista</h4>

          <div className="form-linha">
            <label>Nome</label>
            <input type="text" value={nomeentrevista} onChange={e => { setnomeentrevista(e.target.value); validateField("nomeentrevista", e.target.value); }} />
            {errors.nomeentrevista && <span className="erro">{errors.nomeentrevista}</span>}
          </div>

          <div className="form-linha">
            <label>Email</label>
            <input type="email" value={email} onChange={e => { setemail(e.target.value); validateField("email", e.target.value); }} />
            {errors.email && <span className="erro">{errors.email}</span>}
          </div>

          <div className="botoes-form">
            <button onClick={() => navigate(-1)}>Voltar</button>
            <button onClick={handleAtualizar}>Atualizar Proposta</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditarProposta;
