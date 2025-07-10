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
  const adminId = userData?.user_id;

  useEffect(() => {
    if (!userData || userData.nome_role !== "Administrador") {
      navigate("/login");
      return;
    }

    const fetchOcultas = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/propostas-ocultas/admin/${adminId}`);
        const idsOcultos = res.data.map((p) => p.id_proposta);

        const todasPropostas = await axios.get("http://localhost:8000/propostas");
        const propostasFiltradas = todasPropostas.data.filter((p) =>
          idsOcultos.includes(p.id_proposta)
        );

        setPropostasOcultas(propostasFiltradas);
      } catch (err) {
        console.error("Erro ao buscar propostas ocultas:", err);
      }
    };

    fetchOcultas();
  }, [navigate, adminId]);

  const mostrarProposta = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/propostas-ocultas/${id}`);
      setPropostasOcultas((prev) => prev.filter((p) => p.id_proposta !== id));
    } catch (error) {
      console.error("Erro ao mostrar proposta:", error);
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
                  className="btn-mostrar"
                  onClick={(e) => {
                    e.stopPropagation();
                    mostrarProposta(p.id_proposta);
                  }}
                  title="Mostrar Proposta"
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
