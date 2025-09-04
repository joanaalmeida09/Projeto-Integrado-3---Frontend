import React, { useEffect, useState } from "react";
import "./PaginaAdministrador.css";
import { FiEyeOff, FiPlus } from "react-icons/fi";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import BootstrapCard from "../../components/card"; 
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PropostasDashboard from "../../components/PropostasDashboard";

const PaginaAdministrador = () => {
  const [propostas, setPropostas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modoOcultar, setModoOcultar] = useState(false);
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("userData"));

  // só admins
  useEffect(() => {
    if (!userData?.nome_role || userData.nome_role !== "Administrador") {
      navigate("/login");
    }
  }, [navigate, userData]);

  // carregar propostas (as públicas/ativas)
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/propostas");
      const propostasAtivas = (res.data || []).filter((p) => p.validada === true);
      setPropostas(propostasAtivas);
    } catch (error) {
      console.error("Erro ao buscar propostas:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ocultar (já tinhas)
  const handleOcultar = async (id) => {
    try {
      await axios.put(`http://localhost:8000/propostas/${id}/ocultar`);
      alert("Proposta ocultada com sucesso");
      // atualiza a lista
      setPropostas((prev) => prev.filter((p) => Number(p.id_proposta) !== Number(id)));
    } catch (error) {
      console.error("Erro ao ocultar proposta:", error);
    }
  };

  // quando o card dispara onDeleted (apagar), removemos da UI
  const handleDeleted = (id) => {
    setPropostas((prev) => prev.filter((p) => Number(p.id_proposta) !== Number(id)));
  };

  // filtro de pesquisa
  const propostasFiltradas = propostas.filter(
    (p) =>
      (p.titulo || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.descricao || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-page">
      <Navbar onSearch={setSearchTerm} />
      <SidebarAdmin activePage="admin" />

      <div className="main-content">
        <div className="dashboard-flex">
          <PropostasDashboard />
        </div>

        <div className="header-propostas">
          <h3 className="titulo-propostas">Gestão de Propostas</h3>
          <div className="action-buttons">
            <button
              className="action-btn"
              onClick={() => setModoOcultar((prev) => !prev)}
              title="Ativar/Desativar modo ocultar"
            >
              <FiEyeOff color={modoOcultar ? "red" : "#3D5278"} />
              Ocultar Propostas
            </button>
            <button
              className="action-btn"
              onClick={() => navigate("/adicionar-proposta")}
              title="Adicionar nova proposta"
            >
              <FiPlus />
              Adicionar Proposta
            </button>
          </div>
        </div>

        <div className="cards-container">
          {propostasFiltradas.map((p) => (
            <BootstrapCard
              key={p.id_proposta}
              id={p.id_proposta}
              title={p.titulo}
              description={p.descricao}
              photoUrl={p.photo_path}
              deadline={p.prazo_candidatura || p.deadline || p.prazo || p.data_limite || null}
              context="admin"          // 👉 faz o card comportar-se como admin (mostra botão apagar)
              showSave={false}         // 👉 garante que o “Guardar” não aparece para admin
              onDeleted={() => handleDeleted(p.id_proposta)} // 👉 remove o card após apagar
            >
              {modoOcultar && (
                <button
                  onClick={(e) => { e.stopPropagation(); handleOcultar(p.id_proposta); }}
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

          {propostasFiltradas.length === 0 && (
            <div style={{ padding: "1rem", color: "#64748b" }}>
              Sem propostas a listar.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaginaAdministrador;
