import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiArrowLeft } from "react-icons/fi";
import Navbar from "../../components/navbar";
import "./CriarPerfilUtilizador.css";

const VerPerfilGestor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [gestor, setGestor] = useState(null);

  useEffect(() => {
    const fetchGestor = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/users/${id}`);
        setGestor(res.data);
      } catch (err) {
        console.error("Erro ao buscar gestor:", err);
      }
    };
    fetchGestor();
  }, [id]);

  if (!gestor) return <p style={{ padding: "30px" }}>A carregar...</p>;

  return (
    <>
      <Navbar showSearch={false} />
      <div className="perfil-container">
        <div className="perfil-wrapper">
          <div className="perfil-lado-esquerdo">
            <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores?tab=gestores")}>
              <FiArrowLeft />
            </button>
            <img src="/default-avatar.png" alt="Foto Perfil" className="foto-perfil" />
            <h2 className="nome">{gestor.nome_user}</h2>
            <p className="funcao">Gestor de Departamento</p>
          </div>

          <div className="perfil-lado-direito">
            <h2>Informação Pessoal</h2>
            <div className="info-linha"><strong>Nome Completo</strong><p>{gestor.nome_user}</p></div>
            <div className="info-linha"><strong>Idade</strong><p>{gestor.Idade || "N/A"}</p></div>
            <div className="info-linha"><strong>Email</strong><p>{gestor.email}</p></div>
            <div className="info-linha"><strong>Contacto</strong><p>{gestor.contacto || "N/A"}</p></div>
            <div className="info-linha"><strong>Função</strong><p>Gestor de Departamento</p></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VerPerfilGestor;
