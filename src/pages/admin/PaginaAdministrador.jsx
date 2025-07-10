import React, { useEffect, useState } from "react";
import "./PaginaAdministrador.css";
import {
  FiEyeOff,
  FiPlus
} from "react-icons/fi";
import BootstrapCard from "../../components/card";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar"; // ✅ usa o componente Navbar
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PaginaAdministrador = () => {
  const [proposta, setProposta] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // ⬅️ caso queiras pesquisa no futuro
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData?.nome_role || userData.nome_role !== "Administrador") {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    const fetchPropostas = async () => {
      try {
        const res = await axios.get("http://localhost:8000/propostas");
        setProposta(res.data);
      } catch (error) {
        console.error("Erro ao buscar propostas:", error);
      }
    };
    fetchPropostas();
  }, []);

  // 🔍 caso atives a pesquisa futuramente
  const propostasFiltradas = proposta.filter((p) =>
    p.titulo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.descricao?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-page">
      {/* Usa a navbar como componente */}
      <Navbar onSearch={setSearchTerm} />

      {/* Sidebar */}
      <SidebarAdmin activePage="admin" />

      {/* Botões topo direito */}
      <div className="action-buttons">
        <button className="action-btn">
          <FiEyeOff />
          Ocultar Proposta
        </button>
        <button
          className="action-btn"
          onClick={() => navigate("/adicionar-proposta")}
        >
          <FiPlus />
          Adicionar Proposta
        </button>
      </div>

      {/* Conteúdo principal */}
      <div className="main-content">
        <div className="topo-propostas">
          <h3 className="titulo-propostas">Gestão de Propostas</h3>
        </div>

        {/* Cards */}
        <div className="cards-container">
          {propostasFiltradas.map((p) => (
            <BootstrapCard
              key={p.id_proposta}
              id={p.id_proposta}
              photoUrl={p.photo_path}
              title={p.titulo}
              description={p.descricao}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaginaAdministrador;
