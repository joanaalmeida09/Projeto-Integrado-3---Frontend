import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BootstrapCard from "../../components/card";
import "./PaginaEstudante.css";
import SidebarEstudante from "./SidebarEstudante";
import axios from "axios";
import Navbar from "../../components/navbar";
import Swal from "sweetalert2";
import FiltrosPropostas from "../../components/FiltrosPropostas";

const PaginaEstudante = () => {
  const [propostas, setPropostas] = useState([]);
  const [favoritosIds, setFavoritosIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // 🔵 estado do modal e filtros
  const [openFiltros, setOpenFiltros] = useState(false);
  const [filtrosAtivos, setFiltrosAtivos] = useState(false);
  const [currentFilters, setCurrentFilters] = useState({
    departamentos: [],
    contratos: [],
    local: null,
    depLabels: [],
    conLabels: [],
  });

  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData || userData.nome_role !== "Aluno/Ex-Aluno") {
      navigate("/login");
    }
  }, [navigate]);

  const fetchAll = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("userData"));
      const [resPropostas, resFavoritos] = await Promise.all([
        axios.get("http://localhost:8000/propostas"),
        axios.get(`http://localhost:8000/favoritos/${userData.user_id}`)
      ]);

      const propostasValidas = resPropostas.data.filter(p => p.validada);
      setPropostas(propostasValidas);
      setFavoritosIds(resFavoritos.data.map((p) => p.id_proposta));
      setFiltrosAtivos(false);
      setCurrentFilters({ departamentos: [], contratos: [], local: null, depLabels: [], conLabels: [] });
    } catch (error) {
      console.error("Erro ao buscar propostas ou favoritos:", error);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const toggleFavorito = async (propostaId) => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData) return;

    const isFavorito = favoritosIds.includes(propostaId);

    const resultado = await Swal.fire({
      title: isFavorito
        ? "Deseja remover esta proposta dos favoritos?"
        : "Deseja adicionar esta proposta aos favoritos?",
      showDenyButton: true,
      confirmButtonText: isFavorito ? "Remover" : "Adicionar",
      denyButtonText: `Cancelar`,
      customClass: { confirmButton: 'btn-swal-confirm', denyButton: 'btn-swal-deny' },
      buttonsStyling: false
    });

    if (resultado.isConfirmed) {
      try {
        if (isFavorito) {
          await axios.delete("http://localhost:8000/favoritos/remove", {
            data: { userId: userData.user_id, propostaId }
          });
          setFavoritosIds((prev) => prev.filter((id) => id !== propostaId));
          Swal.fire("Removida dos favoritos!", "", "success");
        } else {
          await axios.post("http://localhost:8000/favoritos/add", {
            userId: userData.user_id,
            propostaId
          });
          setFavoritosIds((prev) => [...prev, propostaId]);
          Swal.fire("Adicionada aos favoritos!", "", "success");
        }
      } catch (error) {
        console.error("Erro ao alternar favorito:", error);
        Swal.fire("Erro!", "Não foi possível alterar o favorito.", "error");
      }
    }
  };

  // 🔵 aplicar filtros (guarda também labels para as badges)
  const handleApplyFilters = async ({ departamentos, contratos, local, depLabels, conLabels }) => {
    try {
      const params = new URLSearchParams();
      if (departamentos?.length) params.append("departamentos", departamentos.join(","));
      if (contratos?.length) params.append("contratos", contratos.join(","));
      if (local) params.append("local", local);

      const url = `http://localhost:8000/propostas/filtros${params.toString() ? `?${params.toString()}` : ""}`;
      const { data } = await axios.get(url);
      setPropostas((data || []).filter(p => p.validada));

      const any = Boolean(departamentos?.length || contratos?.length || local);
      setFiltrosAtivos(any);
      setCurrentFilters({ departamentos, contratos, local: local || null, depLabels: depLabels || [], conLabels: conLabels || [] });
    } catch (e) {
      console.error("Erro ao aplicar filtros:", e);
    }
  };

  // 🔵 remover 1 badge e reaplicar
  const removeBadge = async (type, value) => {
    const next = { ...currentFilters };

    if (type === 'dep') {
      const idx = next.departamentos.indexOf(value);
      if (idx > -1) {
        next.departamentos = next.departamentos.filter(v => v !== value);
        next.depLabels = next.depLabels.filter((_, i) => i !== idx);
      }
    } else if (type === 'con') {
      const idx = next.contratos.indexOf(value);
      if (idx > -1) {
        next.contratos = next.contratos.filter(v => v !== value);
        next.conLabels = next.conLabels.filter((_, i) => i !== idx);
      }
    } else if (type === 'loc') {
      next.local = null;
    }

    // Reaplica com o objeto atualizado
    await handleApplyFilters(next);
  };

  const propostasFiltradas = propostas.filter((p) =>
    p.titulo?.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
    p.descricao?.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="student-page">
      <Navbar onSearch={setSearchTerm} showPerfilLink={true} />
      <SidebarEstudante activePage="propostas" />
      <div className="main-content">
        <div className="topo-propostas" style={{ alignItems: 'center' }}>
          <h3 className="titulo-propostas" style={{ marginBottom: 0 }}>Propostas Disponíveis</h3>

          {/* 🔵 contador + botões */}
          <div style={{ marginLeft: "auto", display: "flex", gap: "10px", alignItems: "center" }}>
            <span style={{ color: "#64748b", fontWeight: 600 }}>
              {propostasFiltradas.length} resultado{propostasFiltradas.length === 1 ? "" : "s"}
            </span>
            {filtrosAtivos && (
              <button className="btn-swal-deny" onClick={fetchAll}>
                Limpar filtros
              </button>
            )}
            <button
              className="btn-swal-confirm"
              style={{ backgroundColor: "#3D5278" }}
              onClick={() => setOpenFiltros(true)}
            >
              Filtrar
            </button>
          </div>
        </div>

        {/* 🔵 badges de filtros ativos */}
        {filtrosAtivos && (
          <div className="filtros-active-badges" style={{ margin: "10px 0 6px" }}>
            {currentFilters.depLabels.map((label, i) => (
              <span className="filtro-badge" key={`dep-${currentFilters.departamentos[i]}`}>
                {label} <span className="x" onClick={() => removeBadge('dep', currentFilters.departamentos[i])}>×</span>
              </span>
            ))}
            {currentFilters.conLabels.map((label, i) => (
              <span className="filtro-badge" key={`con-${currentFilters.contratos[i]}`}>
                {label} <span className="x" onClick={() => removeBadge('con', currentFilters.contratos[i])}>×</span>
              </span>
            ))}
            {currentFilters.local && (
              <span className="filtro-badge" key="loc">
                {currentFilters.local} <span className="x" onClick={() => removeBadge('loc')}>×</span>
              </span>
            )}
          </div>
        )}

        <div className="cards-container">
          {propostasFiltradas.length > 0 ? (
            propostasFiltradas.map((p) => (
              <BootstrapCard
                key={p.id_proposta}
                id={p.id_proposta}
                photoUrl={p.photo_path}
                title={p.titulo}
                description={p.descricao}
                deadline={p.prazo_candidatura}   // ✅ novo campo para o status
              >
                <div
                  className="circle-favorito"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorito(p.id_proposta);
                  }}
                >
                  {favoritosIds.includes(p.id_proposta) ? "★" : "☆"}
                </div>
              </BootstrapCard>
            ))
          ) : (
            <p style={{ marginTop: '1rem', color: '#888' }}>
              Nenhuma proposta encontrada para a pesquisa atual.
            </p>
          )}
        </div>
      </div>

      {/* Modal de Filtros */}
      <FiltrosPropostas
        open={openFiltros}
        onClose={() => setOpenFiltros(false)}
        onApply={handleApplyFilters}
        propostas={propostas}
      />
    </div>
  );
};

export default PaginaEstudante;
