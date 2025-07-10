import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiArrowLeft } from "react-icons/fi";
import Navbar from "../../components/navbar";
import Swal from "sweetalert2";
import "./CriarPerfilUtilizador.css";

const EditarEmpresa = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");

  useEffect(() => {
    const fetchEmpresa = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/users/${id}`);
        const data = res.data;
        setNome(data.nome_user || "");
        setEmail(data.email || "");
        setContacto(data.contacto || "");
      } catch (err) {
        console.error("Erro ao carregar empresa:", err);
        Swal.fire("Erro", "Não foi possível carregar os dados da empresa.", "error");
      }
    };

    fetchEmpresa();
  }, [id]);

  const handleUpdateEmpresa = async () => {
    try {
      await axios.put(`http://localhost:8000/users/${id}`, {
        nome_user: nome,
        email,
        contacto
      });

      Swal.fire({
        icon: "success",
        title: "Empresa atualizada com sucesso!"
      });

      navigate("/gestao-utilizadores?tab=empresas");
    } catch (err) {
      console.error("Erro ao atualizar empresa:", err);
      Swal.fire("Erro", "Não foi possível atualizar os dados da empresa.", "error");
    }
  };

  return (
    <div className="perfil-container">
      <Navbar showSearch={false} />
      <div className="perfil-wrapper">
        <div className="perfil-lado-esquerdo">
          <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores?tab=empresas")}>
            <FiArrowLeft />
          </button>
          <img src="/default-avatar.png" alt="Foto Perfil" className="foto-perfil" />
          <h2 className="nome">{nome}</h2>
          <p className="funcao">Empresa</p>
        </div>

        <div className="perfil-lado-direito">
          <h2>Editar Empresa</h2>

          <div className="form-linha">
            <label><strong>Nome</strong></label>
            <span className="space" />
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>

          <div className="form-linha">
            <label><strong>Email</strong></label>
            <span className="space" />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-linha">
            <label><strong>Contacto</strong></label>
            <span className="space" />
            <input type="tel" value={contacto} onChange={(e) => setContacto(e.target.value)} />
          </div>

          <div className="botoes-form">
            <button onClick={() => navigate("/gestao-utilizadores?tab=empresas")}>Cancelar</button>
            <button onClick={handleUpdateEmpresa}>Guardar Alterações</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditarEmpresa;
