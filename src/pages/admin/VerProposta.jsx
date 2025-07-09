import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './addproposta.css';
import SidebarAdmin from '../../components/SidebarAdmin';
import axios from 'axios';
import { FiSearch, FiBell } from 'react-icons/fi';

const VerProposta = () => {
  const { id } = useParams();

  const [fotoPreview, setFotoPreview] = useState(null);
  const [nomeproposta, setnomeproposta] = useState('');
  const [descricao, setdescricao] = useState('');
  const [tipocontrato, settipocontrato] = useState('');
  const [localtrabalho, setlocaltrabalho] = useState('');
  const [prazocandidaturas, setprazocandidaturas] = useState('');
  const [competenciastecnicas, setcompetenciastecnicas] = useState('');
  const [Softskills, setSoftskills] = useState([]);
  const [Softskillsescolhida, setSoftskillsescolhida] = useState('');
  const [nomeentrevista, setnomentrevista] = useState('');
  const [email, setemail] = useState('');
  const [tiposContrato, settiposContrato] = useState([]);
  const [nomeDepartamento, setNomeDepartamento] = useState('');

  useEffect(() => {
    const fetchProposta = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/propostas/${id}`);
        const data = res.data;

        setnomeproposta(data.titulo);
        setdescricao(data.descricao);
        settipocontrato(data.id_tipocontrato);
        setlocaltrabalho(data.localtrabalho);
        setprazocandidaturas(data.prazo_candidatura);
        setcompetenciastecnicas(data.competencias_tecnicas);
        setnomentrevista(data.contactoentrevista);
        setemail(data.email);
        setNomeDepartamento(data.nome_departamento || '');
        setSoftskillsescolhida(data.id_softskill || '');

        if (data.photo_path) {
          setFotoPreview(`http://localhost:8000/uploads/${data.photo_path}`);
        }
      } catch (error) {
        console.error("Erro ao buscar proposta:", error);
        alert("Ocorreu um erro ao buscar os dados da proposta.");
      }
    };

    fetchProposta();
  }, [id]);

  useEffect(() => {
    axios.get("http://localhost:8000/tipo_contrato")
      .then(res => settiposContrato(res.data));

    axios.get("http://localhost:8000/competencias_soft_skills")
      .then(res => setSoftskills(res.data));
  }, []);

  return (
    <div className="admin-page">
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <img src="/assets/img/logo.png" alt="FinderJob Logo" className="admin-logo" />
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

      <SidebarAdmin activePage="" />

      <div className="main-content no-padding">
        <div className="foto-preview" style={{ backgroundColor: fotoPreview ? "transparent" : "#b3b3b3" }}>
          {fotoPreview ? (
            <img src={fotoPreview} alt="Pré-visualização" className="w-100 h-100" style={{ objectFit: 'cover' }} />
          ) : (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Sem imagem</span>
            </div>
          )}
        </div>

        <div className="formulario-proposta">
          <div className="form-linha">
            <label>Nome da Proposta</label>
            <input disabled type="text" value={nomeproposta} />
          </div>

          <div className="form-linha">
            <label>Descrição</label>
            <textarea disabled value={descricao} />
          </div>

          <div className="form-linha">
            <label>Perdil do Candidato</label>
            <input disabled type="text" value={nomeDepartamento} />
          </div>

          <div className="form-linha">
            <label>Tipo de Contrato</label>
            <select disabled value={tipocontrato}>
              <option value="">Selecione um tipo</option>
              {tiposContrato.map((tipo) => (
                <option key={tipo.id_tipocontrato} value={tipo.id_tipocontrato}>
                  {tipo.tipocontrato}
                </option>
              ))}
            </select>
          </div>

          <div className="form-linha">
            <label>Local de Trabalho</label>
            <input disabled type="text" value={localtrabalho} />
          </div>

          <div className="form-linha">
            <label>Prazo para Candidaturas</label>
            <input disabled type="date" value={prazocandidaturas} />
          </div>

          <div className="form-linha">
            <label>Competências Técnicas</label>
            <textarea disabled value={competenciastecnicas} />
          </div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <select disabled value={Softskillsescolhida}>
              <option value="">Selecione uma opção</option>
              {Softskills.map((s) => (
                <option key={s.id_competencia_skill} value={s.id_competencia_skill}>
                  {s.nome_competencia_skill}
                </option>
              ))}
            </select>
          </div>

          <h4 style={{ color: "#3d5278", marginTop: "1rem" }}>Contacto para Entrevista</h4>

          <div className="form-linha">
            <label>Nome</label>
            <input disabled type="text" value={nomeentrevista} />
          </div>

          <div className="form-linha">
            <label>Email</label>
            <input disabled type="email" value={email} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerProposta;
