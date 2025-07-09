import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import "./addproposta.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import axios from 'axios';
import { FiSearch, FiBell } from "react-icons/fi";

const EditarProposta = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [fotoPreview, setFotoPreview] = useState(null);
  const [nomeproposta, setnomeproposta] = useState("");
  const [descricao, setdescricao] = useState("");
  const [perfilcandidato, setperfilcandidato] = useState("");
  const [tipocontrato, settipocontrato] = useState("");
  const [localtrabalho, setlocaltrabalho] = useState("");
  const [prazocandidaturas, setprazocandidaturas] = useState("");
  const [competenciastecnicas, setcompetenciastecnicas] = useState("");
  const [Softskills, setSoftskills] = useState([]);
  const [Softskillsescolhida, setSoftskillsescolhida] = useState("");
  const [nomeentrevista, setnomentrevista] = useState("");
  const [email, setemail] = useState("");
  const [tiposContrato, settiposContrato] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  const [departamentoSelecionado, setDepartamentoSelecionado] = useState("");

  const fileinputref = useRef(null);

  useEffect(() => {
    const fetchProposta = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/propostas/${id}`);
        const data = res.data;

        setnomeproposta(data.titulo);
        setdescricao(data.descricao);
        setperfilcandidato(data.perfil_candidato);
        settipocontrato(data.id_tipocontrato);
        setlocaltrabalho(data.localtrabalho);
        setprazocandidaturas(data.prazo_candidatura);
        setcompetenciastecnicas(data.competencias_tecnicas);
        setnomentrevista(data.contactoentrevista);
        setemail(data.email);
        setDepartamentoSelecionado(data.id_departamento);
        setSoftskillsescolhida(data.id_softskill || '');
        setFotoPreview(data.photo_path ? `http://localhost:8000/uploads/${data.photo_path}` : null);
      } catch (error) {
        console.error("Erro ao buscar proposta:", error);
        alert("Erro ao carregar dados da proposta.");
      }
    };

    fetchProposta();
  }, [id]);

  useEffect(() => {
    axios.get("http://localhost:8000/tipo_contrato").then(res => settiposContrato(res.data));
    axios.get("http://localhost:8000/competencias_soft_skills").then(res => setSoftskills(res.data));
    axios.get("http://localhost:8000/departamentos").then(res => setDepartamentos(res.data));
  }, []);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setFotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleVoltar = () => {
    navigate(-1);
  };

  const handleAtualizar = async () => {
    try {
      const file = fileinputref.current?.files?.[0];
      let filename = null;

      if (file) {
        const formData = new FormData();
        formData.append("image", file);

        const uploadRes = await axios.post("http://localhost:8000/upload/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });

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
        photo_path: filename,
        perfil_candidato,
        prazo_candidatura: prazocandidaturas,
        competencias_tecnicas,
        email,
        id_departamento: departamentoSelecionado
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
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <img src="/assets/img/logo.png" alt="Logo" className="admin-logo" />
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input type="text" placeholder="Procura algo..." disabled />
          </div>
        </div>
        <div className="admin-navbar-right">
          <button className="icon-button"><FiBell className="notification-icon" /></button>
          <img src="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg" alt="Avatar" className="avatar-img" />
        </div>
      </nav>

      <SidebarAdmin activePage="editar-proposta" />

      <div className="main-content no-padding">
        <div
          className="foto-preview"
          onClick={() => document.getElementById('input-foto').click()}
          style={{ backgroundColor: fotoPreview ? "transparent" : "#b3b3b3" }}
        >
          <input
            ref={fileinputref}
            id="input-foto"
            type="file"
            accept="image/*"
            onChange={handleFotoChange}
            style={{ display: 'none' }}
          />
          {fotoPreview ? (
            <img src={fotoPreview} alt="Pré-visualização" className="w-100 h-100" style={{ objectFit: 'cover' }} />
          ) : (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Adicionar Foto</span>
            </div>
          )}
        </div>

        <div className="formulario-proposta">
          <div className="form-linha"><label>Nome da Proposta</label><input type="text" value={nomeproposta} onChange={e => setnomeproposta(e.target.value)} /></div>
          <div className="form-linha"><label>Descrição</label><textarea value={descricao} onChange={e => setdescricao(e.target.value)} /></div>
          <div className="form-linha"><label>Perfil do Candidato</label><input type="text" value={perfilcandidato} onChange={e => setperfilcandidato(e.target.value)} /></div>

          <div className="form-linha">
            <label>Departamento</label>
            <select value={departamentoSelecionado} onChange={e => setDepartamentoSelecionado(e.target.value)}>
              <option value="">Selecione um departamento</option>
              {departamentos.map(dep => (
                <option key={dep.id_departamento} value={dep.id_departamento}>
                  {dep.nome}
                </option>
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
          <div className="form-linha"><label>Prazo para Candidaturas</label><input type="date" value={prazocandidaturas} onChange={e => setprazocandidaturas(e.target.value)} /></div>
          <div className="form-linha"><label>Competências Técnicas</label><textarea value={competenciastecnicas} onChange={e => setcompetenciastecnicas(e.target.value)} /></div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <select value={Softskillsescolhida} onChange={e => setSoftskillsescolhida(e.target.value)}>
              <option value="">Selecione uma opção</option>
              {Softskills.map(skill => (
                <option key={skill.id_competencia_skill} value={skill.id_competencia_skill}>
                  {skill.nome_competencia_skill}
                </option>
              ))}
            </select>
          </div>

          <h4 style={{ color: "#3d5278", marginTop: "1rem" }}>Contacto para Entrevista</h4>
          <div className="form-linha"><label>Nome</label><input type="text" value={nomeentrevista} onChange={e => setnomentrevista(e.target.value)} /></div>
          <div className="form-linha"><label>Email</label><input type="email" value={email} onChange={e => setemail(e.target.value)} /></div>

          <div className="botoes-form">
            <button onClick={handleVoltar}>Voltar</button>
            <button onClick={handleAtualizar}>Atualizar Proposta</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditarProposta;
