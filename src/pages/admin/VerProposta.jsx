import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './Proposta.css';
import SidebarAdmin from '../../components/SidebarAdmin';
import axios from 'axios';
import Navbar from '../../components/navbar';
import { useNavigate } from 'react-router-dom';

const VerProposta = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar />
      <SidebarAdmin activePage="" />

      <div className="main-content no-padding">
        <div
          className="foto-preview"
          style={{ backgroundColor: fotoPreview ? "transparent" : "#b3b3b3" }}
        >
          {fotoPreview ? (
            <img
              src={fotoPreview}
              alt="Pré-visualização"
              className="w-100 h-100"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Sem imagem</span>
            </div>
          )}
        </div>

        <div className="verproposta-detalhes">
          <h2 className="verproposta-titulo">Ver Proposta</h2>

          <div className="verproposta-linha"><strong>Nome da Proposta</strong><span>{nomeproposta}</span></div>
          <div className="verproposta-linha"><strong>Descrição</strong><span>{descricao}</span></div>
          <div className="verproposta-linha"><strong>Perfil do Candidato</strong><span>{nomeDepartamento}</span></div>
          <div className="verproposta-linha"><strong>Tipo de Contrato</strong><span>{tiposContrato.find(t => t.id_tipocontrato == tipocontrato)?.tipocontrato || '-'}</span></div>
          <div className="verproposta-linha"><strong>Local de Trabalho</strong><span>{localtrabalho}</span></div>
          <div className="verproposta-linha"><strong>Prazo para Candidaturas</strong><span>{prazocandidaturas}</span></div>
          <div className="verproposta-linha"><strong>Competências Técnicas</strong><span>{competenciastecnicas}</span></div>
          <div className="verproposta-linha"><strong>Competências Softskills</strong><span>{Softskills.find(s => s.id_competencia_skill == Softskillsescolhida)?.nome_competencia_skill || '-'}</span></div>

          <h4 className="verproposta-subtitulo">Contacto para Entrevista</h4>
          <div className="verproposta-linha"><strong>Nome</strong><span>{nomeentrevista}</span></div>
          <div className="verproposta-linha"><strong>Email</strong><span>{email}</span></div>
        </div>
      </div>

      <button
        className="editar-proposta-botao"
        onClick={() => navigate(`/editar-proposta/${id}`)}
      >
        Editar Proposta
      </button>
    </div>
  );
};

export default VerProposta;
