import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CriarPerfilUtilizador.css";
import Navbar from "../../components/navbar";
import { FiArrowLeft } from "react-icons/fi";

const VerPerfilEmpresa = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [empresa, setEmpresa] = useState(null);

  useEffect(() => {
    const fetchEmpresa = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/users/${id}`);
        setEmpresa(res.data);
      } catch (error) {
        console.error("Erro ao buscar empresa:", error);
      }
    };

    fetchEmpresa();
  }, [id]);

  if (!empresa) {
    return <p style={{ padding: "30px" }}>A carregar...</p>;
  }

  return (
    <>
      <Navbar showSearch={false} />

      <div className="perfil-container">
        <div className="perfil-wrapper">
          {/* Coluna da esquerda */}
          <div className="perfil-lado-esquerdo">
            <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores?tab=empresas")}>
              <FiArrowLeft />
            </button>
            <img src="/default-avatar.png" alt="Foto Perfil" className="foto-perfil" />
            <h2 className="nome">{empresa.nome_user}</h2>
            <p className="funcao">Empresa</p>
          </div>

          {/* Coluna da direita */}
          <div className="perfil-lado-direito">
            <h2>Informação da Empresa</h2>

            <div className="info-linha">
              <strong>Nome:</strong>
              <p>{empresa.nome_user}</p>
            </div>

            <div className="info-linha">
              <strong>Email:</strong>
              <p>{empresa.email}</p>
            </div>

            <div className="info-linha">
              <strong>Contacto:</strong>
              <p>{empresa.contacto || "N/A"}</p>
            </div>

            <div className="info-linha">
              <strong>Função:</strong>
              <p>Empresa</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VerPerfilEmpresa;
