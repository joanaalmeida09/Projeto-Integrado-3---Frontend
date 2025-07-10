import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiArrowLeft } from "react-icons/fi";
import Navbar from "../../components/navbar";
import "./CriarPerfilUtilizador.css";

const EditarGestor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");

  useEffect(() => {
    const fetchGestor = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/users/${id}`);
        const gestor = res.data;
        setNome(gestor.nome_user);
        setEmail(gestor.email);
        setContacto(gestor.contacto || "");
      } catch (err) {
        console.error("Erro ao buscar gestor:", err);
      }
    };
    fetchGestor();
  }, [id]);

  const handleGuardar = async () => {
    try {
      await axios.put(`http://localhost:8000/users/${id}`, {
        nome_user: nome,
        email,
        contacto,
      });

      alert("Gestor atualizado com sucesso!");
      navigate("/gestao-utilizadores?tab=gestores");
    } catch (error) {
      console.error("Erro ao atualizar gestor:", error);
      alert("Erro ao atualizar gestor.");
    }
  };

  return (
    <div className="perfil-container">
      <Navbar />
      <div className="perfil-wrapper">
        <div className="perfil-lado-esquerdo">
          <button className="voltar-button" onClick={() => navigate(-1)}>
            <FiArrowLeft />
          </button>
          <img src="/default-avatar.png" alt="Foto" className="foto-perfil" />
          <h2 className="nome">{nome}</h2>
          <p className="funcao">Gestor</p>
        </div>

        <div className="perfil-lado-direito">
          <h2>Editar Gestor</h2>
          <div className="form-linha">
            <label>Nome</label>
            <input value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>
          <div className="form-linha">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-linha">
            <label>Contacto</label>
            <input value={contacto} onChange={(e) => setContacto(e.target.value)} />
          </div>
          <div className="botoes-form">
            <button onClick={() => navigate(-1)}>Cancelar</button>
            <button onClick={handleGuardar}>Guardar Alterações</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditarGestor;
