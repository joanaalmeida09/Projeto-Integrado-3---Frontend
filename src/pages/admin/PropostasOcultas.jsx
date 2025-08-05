import React, { useEffect, useState } from "react";
import axios from "axios";
import SidebarAdmin from "../../components/SidebarAdmin";
import { useNavigate } from "react-router-dom";
import BootstrapCard from "../../components/card";
import Navbar from "../../components/navbar";
import { FiEye } from "react-icons/fi";

const PropostasOcultas = () => {
  const [propostasOcultas, setPropostasOcultas] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("userData"));

  useEffect(() => {
    if (!userData || userData.nome_role !== "Administrador") {
      navigate("/login");
    }
  }, [navigate, userData]);

  const fetchOcultas = async () => {
    try {
      const res = await axios.get("http://localhost:8000/propostas/propostas-todas");
      const ocultas = res.data.filter((p) => p.is_hidden === true);
      setPropostasOcultas(ocultas);
    } catch (err) {
      console.error("Erro ao buscar propostas ocultas:", err);
    }
  };

  useEffect(() => {
    fetchOcultas();
  }, []);

  const mostrarProposta = async (id) => {
    try {
      await axios.put(`http://localhost:8000/propostas/${id}/reativar`);
      alert("Proposta reativada com sucesso");
      fetchOcultas();
    } catch (error) {
      console.error("Erro ao reativar proposta:", error);
    }
  };

  const propostasFiltradas = propostasOcultas.filter((p) =>
    p.titulo?.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div className="student-page">
      <Navbar onSearch={(valor) => setPesquisa(valor)} />
      <SidebarAdmin activePage="propostas-ocultas" />
      <div className="main-content">
        <h3 className="titulo-propostas">Propostas Ocultas</h3>
        <div className="cards-container">
          {propostasFiltradas.length > 0 ? (
            propostasFiltradas.map((p) => (
              <BootstrapCard
                key={p.id_proposta}
                id={p.id_proposta}
                title={p.titulo}
                description={p.descricao}
                photoUrl={p.photo_path}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    mostrarProposta(p.id_proposta);
                  }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "green",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                  }}
                  title="Reativar Proposta"
                >
                  <FiEye size={20} />
                </button>
              </BootstrapCard>
            ))
          ) : (
            <p className="texto-sem-propostas">Não há propostas ocultas.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropostasOcultas;
