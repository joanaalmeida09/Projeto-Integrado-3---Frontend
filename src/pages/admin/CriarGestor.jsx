import React, { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./CriarPerfilUtilizador.css";
import Navbar from "../../components/navbar";

const CriarGestor = () => {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");

  const handleCriarGestor = async () => {
    try {
      await axios.post("http://localhost:8000/users", {
        nome_user: nome,
        email,
        contacto,
        password_hash: "1234",
        roleid: 3, // ← ROLE DO GESTOR
      });

      Swal.fire({
        icon: "success",
        title: "Gestor criado com sucesso!",
      });

      navigate("/gestao-utilizadores?tab=gestores");
    } catch (error) {
      console.error("Erro ao criar gestor:", error);
      Swal.fire({
        icon: "error",
        title: "Erro",
        text: "Não foi possível criar o gestor.",
      });
    }
  };

  return (
    <div className="perfil-container">
      <Navbar />

      <div className="perfil-wrapper">
        <div className="perfil-lado-esquerdo">
          <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores?tab=gestores")}>
            <FiArrowLeft />
          </button>
          <img src="/default-avatar.png" alt="Profile" className="foto-perfil" />
          <h2 className="nome">{nome}</h2>
          <p className="funcao">Gestor</p>
        </div>

        <div className="perfil-lado-direito">
          <h2>Informação do Gestor</h2>

          <div className="form-linha">
            <label><strong>Nome</strong></label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>

          <div className="form-linha">
            <label><strong>Email</strong></label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-linha">
            <label><strong>Contacto</strong></label>
            <input type="tel" value={contacto} onChange={(e) => setContacto(e.target.value)} />
          </div>

          <div className="botoes-form">
            <button onClick={() => navigate("/gestao-utilizadores?tab=gestores")}>Voltar</button>
            <button onClick={handleCriarGestor}>Adicionar Gestor</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriarGestor;
