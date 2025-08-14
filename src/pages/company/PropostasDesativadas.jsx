import React, { useEffect, useState } from "react";
import Navbar from "../../components/navbar";
import SidebarCompany from "./SidebarCompany";
import "./PaginaCompany.css";
import Card from "../../components/card"; // <- o teu BootstrapCard
import axios from "axios";
import { FiEye } from "react-icons/fi";
import Swal from "sweetalert2";
import "animate.css";

function PropostasDesativadas() {
  const [propostas, setPropostas] = useState([]);
  const [pesquisa, setPesquisa] = useState("");

  const fetchOcultas = async () => {
    try {
      const res = await axios.get("http://localhost:8000/propostas/propostas-todas");
      const ocultas = (res.data || []).filter((p) => p.is_hidden === true);
      setPropostas(ocultas);
    } catch (err) {
      console.error("Erro ao buscar propostas desativadas:", err);
    }
  };

  useEffect(() => {
    fetchOcultas();
  }, []);

  const reativarProposta = async (id) => {
    const confirmacao = await Swal.fire({
      title: "Queres mesmo reativar esta proposta?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sim, reativar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#9aa3b2",
    });

    if (!confirmacao.isConfirmed) return;

    try {
      await axios.put(`http://localhost:8000/propostas/${id}/reativar`);
      await Swal.fire({
        icon: "success",
        title: "Proposta reativada!",
        timer: 1200,
        showConfirmButton: false,
      });
      fetchOcultas(); // mantém na mesma página e atualiza a lista
    } catch (err) {
      console.error("Erro ao reativar proposta:", err);
      Swal.fire("Erro", "Não foi possível reativar a proposta.", "error");
    }
  };

  const propostasFiltradas = propostas.filter((p) =>
    (p.titulo || "").toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div className="pagina-company-conteudo">
      <Navbar onSearch={setPesquisa} />
      <SidebarCompany />

      <div className="pagina-company-main">
        <div className="topo-company">
          <h2 className="titulo-company">Propostas Desativadas</h2>
        </div>

        <div className="cards-company">
          {propostasFiltradas.length > 0 ? (
            propostasFiltradas.map((p) => (
              <Card
                key={p.id_proposta}
                id={p.id_proposta}
                photoUrl={p.photo_path}
                title={p.titulo}
                description={p.descricao}
                context="company"
                showSave={false}
                companyPathFn={(id) => `/proposta/${id}`}
              >
                {/* Botão verde “Reativar” ao lado do título */}
                <button
                  className="btn-reativar-inline"
                  onClick={(e) => {
                    e.stopPropagation(); // não abre a proposta
                    reativarProposta(p.id_proposta);
                  }}
                  title="Reativar Proposta"
                >
                  <FiEye />
                  Reativar
                </button>
              </Card>
            ))
          ) : (
            <p className="texto-sem-propostas">Não há propostas desativadas.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PropostasDesativadas;
