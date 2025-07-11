import React, { useEffect, useState } from "react";
import "./PaginaAdministrador.css";
import { FiEyeOff, FiPlus } from "react-icons/fi";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import BootstrapCard from "../../components/card";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PaginaAdministrador = () => {
  const [propostas, setPropostas] = useState([]);
  const [propostasOcultas, setPropostasOcultas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modoOcultar, setModoOcultar] = useState(false);
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("userData"));
  const adminId = userData?.user_id;

  useEffect(() => {
    if (!userData?.nome_role || userData.nome_role !== "Administrador") {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    if (!adminId) return;

    const fetchData = async () => {
      try {
        const [resPropostas, resOcultas] = await Promise.all([
          axios.get("http://localhost:8000/propostas"),
          axios.get(`http://localhost:8000/propostas-ocultas/admin/${adminId}`)
        ]);
        const newPropostas  = resPropostas.data.filter(p => p.validada === true);
        setPropostas(newPropostas);
        setPropostasOcultas(resOcultas.data.map(p => p.id_proposta));
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      }
    };

    fetchData();
  }, [adminId]);

  const handleOcultar = async (id) => {
    try {
      await axios.post("http://localhost:8000/propostas-ocultas", {
        id_proposta: id,
        id_admin: adminId,
      });

      setPropostasOcultas((prev) => [...prev, id]);
    } catch (error) {
      console.error("Erro ao ocultar proposta:", error);
    }
  };

  const propostasFiltradas = propostas
    .filter((p) => !propostasOcultas.includes(p.id_proposta))
    .filter(
      (p) =>
        p.titulo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.descricao?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="admin-page">
      <Navbar onSearch={setSearchTerm} />
      <SidebarAdmin activePage="admin" />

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

      <div className="main-content">
        <div className="topo-propostas">
          <h3 className="titulo-propostas">Gestão de Propostas</h3>
        </div>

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
    </div>
  );
};

export default PaginaAdministrador;
