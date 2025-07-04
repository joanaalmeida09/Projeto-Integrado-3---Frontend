import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./addproposta.css";
import SidebarAdmin from "../components/SidebarAdmin";
import axios from 'axios';
import {
  FiSearch,
  FiBell
} from "react-icons/fi";

const AdicionarProposta = () => {
  const [fotoPreview, setFotoPreview] = useState(null);
  const [nomeproposta, setnomeproposta] = useState ("");
  const [descricao, setdescricao] = useState ("");
  const [perfilcandidato, setperfilcandidato] = useState ("");
  const [tipocontrato, settipocontrato] = useState ("");
  const [localtrabalho, setlocaltrabalho] = useState ("");
  const [prazocandidaturas, setprazocandidaturas] = useState ("");
  const [competenciastecnicas, setcompetenciastecnicas] = useState ("");
  const [Softskills, setSoftskills] = useState ([]);
  const [nomeentrevista, setnomentrevista] = useState ("");
  const [email, setemail] = useState ("");
  const [Softskillsescolhida, setSoftskillsescolhida] = useState("");
  const fileinputref = useRef(null);

  const navigate = useNavigate();

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVoltar = () => {
    navigate(-1);
  };
  const handleAdicionar = async () => {
    try {
      const foto = new FormData()
      foto.append ("image", fileinputref.current.files[0]);
      const upload = axios.post ("http://localhost:8000/upload/upload", foto , {
        headers:{
          "Content-Type": "multipart/form-data"
        }
      })
    }
    catch (error) {
      console.error
    }
  };

  useEffect (() => {
    const fetchskills = async () => {
      const res = await axios.get ("http://localhost:8000/competencias_soft_skills")
      console.log(res.data)
      setSoftskills (res.data)
    }
    fetchskills()
  },[])

  return (
    <div className="admin-page">
      {/* Navbar */}
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <img
            src="/assets/img/logo.png"
            alt="FinderJob Logo"
            className="admin-logo"
          />
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input type="text" placeholder="Procura algo..." disabled />
          </div>
        </div>
        <div className="admin-navbar-right">
          <button className="icon-button">
            <FiBell className="notification-icon" />
          </button>
          <img
            src="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
            alt="Utilizador"
            className="avatar-img"
          />
        </div>
      </nav>

      {/* Sidebar */}
      <SidebarAdmin activePage="adicionar-proposta" />

      {/* Área da Imagem + Formulário */}
      <div className="main-content no-padding">
        <div
          className="foto-preview"
          onClick={() => document.getElementById('input-foto').click()}
          style={{
            backgroundColor: fotoPreview ? "transparent" : "#b3b3b3"
          }}
        >
          <input 
            ref={fileinputref}
            id="input-foto"
            type="file"
            accept="image/*"
            onChange={handleFotoChange}
            style={{ display: 'none' }}
          />
          {!fotoPreview && (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Adicionar Foto</span>
            </div>
          )}
        </div>

        {/* Formulário */}
        <div className="formulario-proposta">
          <div className="form-linha">
            <label>Nome da Proposta</label>
            <input type="text" placeholder="Escreva algo..." value={nomeproposta}onChange={(e) => setnomeproposta(e.target.value)} />
          </div>

          <div className="form-linha">
            <label>Descrição</label>
            <textarea placeholder="Escreva algo..." value={descricao}onChange={(e) => setdescricao(e.target.value)}/>
          </div>

          <div className="form-linha">
            <label>Perfil do Candidato</label>
            <input type="text" placeholder="Escreva algo..." value={perfilcandidato}onChange={(e) => setperfilcandidato(e.target.value)}/>
          </div>

          <div className="form-linha">
            <label>Tipo de Contrato</label>
            <input type="text" placeholder="Escreva algo..." value={tipocontrato}onChange={(e) => settipocontrato(e.target.value)}/>
          </div>

          <div className="form-linha">
            <label>Local de Trabalho</label>
            <input type="text" placeholder="Escreva algo..." value={localtrabalho}onChange={(e) => setlocaltrabalho(e.target.value)}/>
          </div>

          <div className="form-linha">
            <label>Prazo para Candidaturas</label>
            <input type="text" placeholder="Escreva algo..." value={prazocandidaturas}onChange={(e) => setprazocandidaturas(e.target.value)}/>
          </div>

          <div className="form-linha">
            <label>Competências Técnicas</label>
            <textarea placeholder="Escreva algo..." value={competenciastecnicas}onChange={(e) => setcompetenciastecnicas(e.target.value)}/>
          </div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <select value={Softskillsescolhida}onChange={(e) => setSoftskillsescolhida(e.target.value)}>
              <option value="">Selecione uma opção</option>
              {Softskills.map( (skills, index) => (
                <option value={skills.id_competencia_skill}>{skills.nome_competencia_skill}</option>
              ))}
            </select>
          </div>

          <h4 style={{ color: "#3d5278", marginTop: "1rem" }}>
            Contacto para Entrevista
          </h4>

          <div className="form-linha">
            <label>Nome</label>
            <input type="text" placeholder="Escreva algo..." value={nomeentrevista}onChange={(e) => setnomentrevista(e.target.value)}/>
          </div>

          <div className="form-linha">
            <label>Email</label>
            <input type="email" placeholder="Escreva algo..." value={email}onChange={(e) => setemail(e.target.value)}/>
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