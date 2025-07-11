import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "animate.css";
import "./adicionarPropostaCompany.css";
import SidebarCompany from "./SidebarCompany";
import Navbar from "../../components/navbar";

const AdicionarPropostaCompany = () => {
  const [fotoPreview, setFotoPreview] = useState(null);
  const fileInputRef = useRef(null);
  const userData = localStorage.getItem('userData');
  const empresaData = userData ? JSON.parse(userData).user_id : null;

  const [nomeproposta, setNomeproposta] = useState("");
  const [descricao, setDescricao] = useState("");
  const [perfil, setPerfil] = useState("");
  const [tipocontrato, setTipocontrato] = useState("");
  const [localtrabalho, setLocaltrabalho] = useState("");
  const [prazo, setPrazo] = useState("");
  const [tecnicas, setTecnicas] = useState("");
  const [softskills, setSoftskills] = useState([]);
  const [softskillsEscolhida, setSoftskillsEscolhida] = useState("");
  const [nomeEntrevista, setNomeEntrevista] = useState("");
  const [email, setEmail] = useState("");

  const [tiposContrato, setTiposContrato] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    console.log("User Data:", empresaData);
    axios.get("http://localhost:8000/tipo_contrato")
      .then(res => setTiposContrato(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:8000/competencias_soft_skills")
      .then(res => setSoftskills(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:8000/departamentos")
      .then(res => setDepartamentos(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setFotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleAdicionarProposta = async () => {
    if (!nomeproposta || !descricao || !tipocontrato || !localtrabalho || !nomeEntrevista) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    try {
      const file = fileInputRef.current?.files?.[0];
      if (!file) {
        alert("Por favor, selecione uma imagem.");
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
        contactoentrevista: nomeEntrevista,
        validada: false,
        photo_path: filename,
        prazo_candidatura: prazo,
        competencias_tecnicas: tecnicas,
        email,
        id_departamento: perfil,
        id_softskill: softskillsEscolhida,
        id_empresa: empresaData
      });

      Swal.fire({
        title: "Proposta enviada!",
        text: "A sua proposta foi enviada para o administrador. Aguarde até ser aceite.",
        icon: "success",
        showClass: {
          popup: "animate__animated animate__fadeInUp animate__faster"
        },
        hideClass: {
          popup: "animate__animated animate__fadeOutDown animate__faster"
        }
      });

    } catch (err) {
      console.error("Erro ao adicionar proposta:", err);
      alert("Erro ao adicionar proposta.");
    }
  };

  return (
    <div className="company-page">
      <Navbar />

      <SidebarCompany activePage="adicionar-proposta" />

      <div className="main-content no-padding">
        <div
          className="foto-preview"
          onClick={() => fileInputRef.current.click()}
          style={{ backgroundImage: fotoPreview ? `url(${fotoPreview})` : "none" }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFotoChange}
            style={{ display: "none" }}
          />
          {!fotoPreview && (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Adicionar Foto</span>
            </div>
          )}
        </div>

        <div className="formulario-proposta">
          <div className="form-linha">
            <label>Nome da Proposta</label>
            <input type="text" value={nomeproposta} onChange={(e) => setNomeproposta(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Descrição</label>
            <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Perfil do Candidato</label>
            <select value={perfil} onChange={(e) => setPerfil(e.target.value)}>
              <option value="">Selecione...</option>
              {departamentos.map(dep => (
                <option key={dep.id_departamento} value={dep.id_departamento}>
                  {dep.nome_departamento}
                </option>
              ))}
            </select>
          </div>

          <div className="form-linha">
            <label>Tipo de Contrato</label>
            <select value={tipocontrato} onChange={(e) => setTipocontrato(e.target.value)}>
              <option value="">Selecione...</option>
              {tiposContrato.map(t => (
                <option key={t.id_tipocontrato} value={t.id_tipocontrato}>
                  {t.tipocontrato}
                </option>
              ))}
            </select>
          </div>

          <div className="form-linha">
            <label>Local de Trabalho</label>
            <input type="text" value={localtrabalho} onChange={(e) => setLocaltrabalho(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Prazo para Candidaturas</label>
            <input type="date" value={prazo} onChange={(e) => setPrazo(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Competências Técnicas</label>
            <textarea value={tecnicas} onChange={(e) => setTecnicas(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <select value={softskillsEscolhida} onChange={(e) => setSoftskillsEscolhida(e.target.value)}>
              <option value="">Selecione...</option>
              {softskills.map(s => (
                <option key={s.id_competencia_skill} value={s.id_competencia_skill}>
                  {s.nome_competencia_skill}
                </option>
              ))}
            </select>
          </div>

          <h4 style={{ color: "#3d5278" }}>Contacto para Entrevista</h4>

          <div className="form-linha">
            <label>Nome</label>
            <input type="text" value={nomeEntrevista} onChange={(e) => setNomeEntrevista(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="botoes-form">
            <button onClick={handleAdicionarProposta}>Solicitar Colocação da Proposta</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdicionarPropostaCompany;