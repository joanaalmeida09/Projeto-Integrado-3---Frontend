import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Proposta.css';
import SidebarAdmin from '../../components/SidebarAdmin';
import Navbar from '../../components/navbar';
import axios from 'axios';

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
  const [softskill, setSoftskill] = useState('');
  const [nomeentrevista, setnomentrevista] = useState('');
  const [email, setemail] = useState('');
  const [departamento, setDepartamento] = useState('');
  const role = JSON.parse(localStorage.getItem('userData'))?.nome_role?.toLowerCase();

  useEffect(() => {
    const fetchProposta = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/propostas/${id}`);
        const data = res.data;

        

        setnomeproposta(data.titulo);
        setdescricao(data.descricao);
        settipocontrato(data.tipo_contrato); // já vem como string
        setlocaltrabalho(data.localtrabalho);
        setprazocandidaturas(data.prazo_candidatura);
        setcompetenciastecnicas(data.competencias_tecnicas);
        setSoftskill(data.nome_softskill || '');
        setnomentrevista(data.contactoentrevista);
        setemail(data.email);
        setDepartamento(data.nome_departamento || '');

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

  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar />
      <SidebarAdmin activePage="" />

      <div className="main-content no-padding">
        <div className="foto-preview" style={{ backgroundColor: fotoPreview ? "transparent" : "#b3b3b3" }}>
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
          <div className="verproposta-linha"><strong>Departamento</strong><span>{departamento}</span></div>
          <div className="verproposta-linha"><strong>Tipo de Contrato</strong><span>{tipocontrato}</span></div>
          <div className="verproposta-linha"><strong>Local de Trabalho</strong><span>{localtrabalho}</span></div>
          <div className="verproposta-linha"><strong>Prazo para Candidaturas</strong><span>{prazocandidaturas}</span></div>
          <div className="verproposta-linha"><strong>Competências Técnicas</strong><span>{competenciastecnicas}</span></div>
          <div className="verproposta-linha"><strong>Competências Softskills</strong><span>{softskill}</span></div>

          <h4 className="verproposta-subtitulo">Contacto para Entrevista</h4>
          <div className="verproposta-linha"><strong>Nome</strong><span>{nomeentrevista}</span></div>
          <div className="verproposta-linha"><strong>Email</strong><span>{email}</span></div>
        </div>
      </div>
{role != 'empresas' && (
      <button
        className="editar-proposta-botao"
        onClick={() => navigate(`/editar-proposta/${id}`)}
      >
        Editar Proposta
      </button>
      )}
    </div>
  );
};

export default VerProposta;
