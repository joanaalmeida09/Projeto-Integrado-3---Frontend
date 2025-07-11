import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Proposta.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import axios from 'axios';
import Navbar from "../../components/navbar";

const AdicionarProposta = () => {
  const [fotoPreview, setFotoPreview] = useState(null);
  const [nomeproposta, setnomeproposta] = useState("");
  const [descricao, setdescricao] = useState("");
  const [tipocontrato, settipocontrato] = useState("");
  const [localtrabalho, setlocaltrabalho] = useState("");
  const [prazocandidaturas, setprazocandidaturas] = useState("");
  const [competenciastecnicas, setcompetenciastecnicas] = useState("");
  const [Softskills, setSoftskills] = useState([]);
  const [Softskillsescolhida, setSoftskillsescolhida] = useState("");
  const [nomeentrevista, setnomentrevista] = useState("");
  const [email, setemail] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [departamentos, setDepartamentos] = useState([]);
  const [tiposContrato, settiposContrato] = useState([]);
  const fileinputref = useRef(null);
  const navigate = useNavigate();

  const [errors, setErrors] = useState({
    nomeproposta: "",
    prazocandidaturas: "",
    nomeentrevista: "",
    email: ""
  });

  useEffect(() => {
    axios.get("http://localhost:8000/tipo_contrato")
      .then(res => settiposContrato(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:8000/competencias_soft_skills")
      .then(res => setSoftskills(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:8000/departamentos")
      .then(res => setDepartamentos(res.data))
      .catch(err => console.error(err));
  }, []);

  // Validações em tempo real
  useEffect(() => {
    const novoErros = { ...errors };

    if (nomeproposta && !/^[A-Za-zÀ-ÿ\s]+$/.test(nomeproposta)) {
      novoErros.nomeproposta = "O nome da proposta deve conter apenas letras.";
    } else {
      novoErros.nomeproposta = "";
    }

    if (nomeentrevista && !/^[A-Za-zÀ-ÿ\s]+$/.test(nomeentrevista)) {
      novoErros.nomeentrevista = "O nome do contacto deve conter apenas letras.";
    } else {
      novoErros.nomeentrevista = "";
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      novoErros.email = "Email inválido.";
    } else {
      novoErros.email = "";
    }

    const hoje = new Date();
    const prazo = new Date(prazocandidaturas);
    if (prazocandidaturas && prazo <= hoje) {
      novoErros.prazocandidaturas = "A data deve ser posterior a hoje.";
    } else {
      novoErros.prazocandidaturas = "";
    }

    setErrors(novoErros);
  }, [nomeproposta, nomeentrevista, email, prazocandidaturas]);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setFotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleVoltar = () => navigate(-1);

  const handleAdicionar = async () => {
    const temErros = Object.values(errors).some(msg => msg !== "");
    if (temErros) {
      alert("Por favor corrija os erros antes de continuar.");
      return;
    }

    if (!nomeproposta || !descricao || !tipocontrato || !localtrabalho || !nomeentrevista) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    try {
      const file = fileinputref.current?.files?.[0];
      if (!file) {
        alert("Por favor, selecione uma imagem antes de continuar.");
        return;
      }

      const formData = new FormData();
      formData.append("image", file);

      const uploadRes = await axios.post("http://localhost:8000/upload/upload", formData);
      const filename = uploadRes.data?.file?.filename;
      if (!filename) throw new Error("Falha no upload da imagem");

      await axios.post("http://localhost:8000/propostas", {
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
        prazo_candidatura: prazocandidaturas,
        competencias_tecnicas: competenciastecnicas,
        email,
        id_departamento: departamento,
        id_softskill: Softskillsescolhida
      });

      alert("Proposta criada com sucesso!");
      navigate("/admin");

    } catch (error) {
      console.error("Erro ao adicionar proposta:", error);
      alert("Erro ao adicionar proposta");
    }
  };

  return (
    <div className="admin-page">
      <Navbar onSearch={null} />
      <SidebarAdmin activePage="adicionar-proposta" />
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
          {!fotoPreview ? (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Adicionar Foto</span>
            </div>
          ) : (
            <img src={fotoPreview} alt="Preview" className="w-100 h-100" style={{ objectFit: "cover" }} />
          )}
        </div>

        <div className="formulario-proposta">
          <div className="form-linha">
            <label>Nome da Proposta</label>
            <input type="text" value={nomeproposta} onChange={e => setnomeproposta(e.target.value)} />
            {errors.nomeproposta && <p className="erro-campo">{errors.nomeproposta}</p>}
          </div>

          <div className="form-linha">
            <label>Descrição</label>
            <textarea value={descricao} onChange={e => setdescricao(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Perfil do Candidato</label>
            <select value={departamento} onChange={e => setDepartamento(e.target.value)}>
              <option value="">Selecione um perfil</option>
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

          <div className="form-linha">
            <label>Local de Trabalho</label>
            <input type="text" value={localtrabalho} onChange={e => setlocaltrabalho(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Prazo para Candidaturas</label>
            <input type="date" value={prazocandidaturas} onChange={e => setprazocandidaturas(e.target.value)} />
            {errors.prazocandidaturas && <p className="erro-campo">{errors.prazocandidaturas}</p>}
          </div>

          <div className="form-linha">
            <label>Competências Técnicas</label>
            <textarea value={competenciastecnicas} onChange={e => setcompetenciastecnicas(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <select value={Softskillsescolhida} onChange={e => setSoftskillsescolhida(e.target.value)}>
              <option value="">Selecione uma opção</option>
              {Softskills.map(s => (
                <option key={s.id_competencia_skill} value={s.id_competencia_skill}>{s.nome_competencia_skill}</option>
              ))}
            </select>
          </div>

          <h4 style={{ color: "#3d5278", marginTop: "1rem" }}>Contacto para Entrevista</h4>

          <div className="form-linha">
            <label>Nome</label>
            <input type="text" value={nomeentrevista} onChange={e => setnomentrevista(e.target.value)} />
            {errors.nomeentrevista && <p className="erro-campo">{errors.nomeentrevista}</p>}
          </div>

          <div className="form-linha">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setemail(e.target.value)} />
            {errors.email && <p className="erro-campo">{errors.email}</p>}
          </div>

          <div className="botoes-form">
            <button onClick={handleVoltar}>Voltar</button>
            <button onClick={handleAdicionar}>Adicionar Proposta</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdicionarProposta;
