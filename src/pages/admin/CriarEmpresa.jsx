import React, { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./CriarPerfilUtilizador.css";
import Navbar from "../../components/navbar";

const CriarEmpresa = () => {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");

  const handleCriarEmpresa = async () => {
    console.log("Tentando criar empresa...");
    try {
      await axios.post("http://localhost:8000/users", {
        nome_user: nome,
        email,
        contacto,
        password_hash: "1234",
        roleid: 1
      });

      Swal.fire({
        icon: "success",
        title: "Empresa criada com sucesso!"
      });

      navigate("/gestao-utilizadores");
    } catch (error) {
      console.error("Erro ao criar empresa:", error);
      Swal.fire({
        icon: "error",
        title: "Erro",
        text: "Não foi possível criar a empresa."
      });
    }
  };

  

  return (
    <div className="perfil-container">
      <Navbar />

      <div className="perfil-wrapper">
        <div className="perfil-lado-esquerdo">
          <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores?tab=empresas")}>
            <FiArrowLeft />
          </button>
          <img src="/default-avatar.png" alt="Profile" className="foto-perfil" />
          <h2 className="nome">{nome}</h2>
          <p className="funcao">Empresa</p>
        </div>

        <div className="perfil-lado-direito">
          <h2>Informação da Empresa</h2>

          <div className="form-linha">
            <label><strong>Nome</strong></label>
            <span className="space" />
            <input
              type="text"
              placeholder="Escreva o nome da empresa..."
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="form-linha">
            <label><strong>Email</strong></label>
            <span className="space" />
            <input
              type="email"
              placeholder="Escreva o email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-linha">
            <label><strong>Contacto</strong></label>
            <span className="space" />
            <input
              type="tel"
              placeholder="Escreva o contacto..."
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
            />
          </div>

          <div className="botoes-form">
            <button onClick={() => navigate("/gestao-utilizadores?tab=empresas")}>Voltar</button>
            <button onClick={handleCriarEmpresa}>Adicionar Empresa</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriarEmpresa;
