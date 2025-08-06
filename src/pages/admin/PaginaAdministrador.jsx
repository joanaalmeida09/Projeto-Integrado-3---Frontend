import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom"; // ✅ necessário para usar o Portal
import "./PaginaAdministrador.css";
import { FiEyeOff, FiPlus } from "react-icons/fi";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import BootstrapCard from "../../components/card";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PropostasDashboard from "../../components/PropostasDashboard";
import ScrollToTopButton from "../../components/ScrollToTopButton"; // ✅ Botão com portal

const PaginaAdministrador = () => {
  const [propostas, setPropostas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modoOcultar, setModoOcultar] = useState(false);
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("userData"));

  // ✅ Verifica se o utilizador tem permissão
  useEffect(() => {
    if (!userData?.nome_role || userData.nome_role !== "Administrador") {
      navigate("/login");
    }
  }, [navigate, userData]);

  // ✅ Buscar propostas
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/propostas");
      const propostasAtivas = res.data.filter((p) => p.validada === true);
      setPropostas(propostasAtivas);
    } catch (error) {
      console.error("Erro ao buscar propostas:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Ocultar proposta
  const handleOcultar = async (id) => {
    try {
      await axios.put(`http://localhost:8000/propostas/${id}/ocultar`);
      alert("Proposta ocultada com sucesso");
      fetchData();
    } catch (error) {
      console.error("Erro ao ocultar proposta:", error);
    }
  };

  // ✅ Filtrar propostas
  const propostasFiltradas = propostas.filter(
    (p) =>
      p.titulo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.descricao?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-page">
      {/* ✅ Navbar e Sidebar */}
      <Navbar onSearch={setSearchTerm} />
      <SidebarAdmin activePage="admin" />

      <div className="main-content">
        {/* ✅ Dashboard de Propostas + Card de Estudantes */}
        <div className="dashboard-flex">
          <PropostasDashboard />
        </div>

        {/* ✅ Cabeçalho com Título e Botões */}
        <div className="header-propostas">
          <h3 className="titulo-propostas">Gestão de Propostas</h3>
          <div className="action-buttons">
            <button
              className="action-btn"
              onClick={() => setModoOcultar((prev) => !prev)}
            >
              <FiEyeOff color={modoOcultar ? "red" : "#3D5278"} />
              Ocultar Propostas
            </button>
            <button
              className="action-btn"
              onClick={() => navigate("/adicionar-proposta")}
            >
              <FiPlus />
              Adicionar Proposta
            </button>
          </div>
        </div>

        {/* ✅ Lista de Propostas */}
        <div className="cards-container">
          {propostasFiltradas.map((p) => (
            <BootstrapCard
              key={p.id_proposta}
              id={p.id_proposta}
              title={p.titulo}
              description={p.descricao}
              photoUrl={p.photo_path}
            >
              {modoOcultar && (
                <button
                  onClick={() => handleOcultar(p.id_proposta)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "red",
                    fontSize: "1.1rem",
                    cursor: "pointer",
                  }}
                  title="Ocultar Proposta"
                >
                  <FiEyeOff />
                </button>
              )}
            </BootstrapCard>
          ))}
        </div>
      </div>

      {/* ✅ Botão Scroll para o Topo montado fora do layout */}
      {ReactDOM.createPortal(<ScrollToTopButton />, document.body)}
    </div>
  );
};

export default PaginaAdministrador;
