import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Building, Check, X } from "lucide-react";
import "./gestaoempresas_gestor.css";
import SidebarGestor from "./SidebarGestor";
import Navbar from "../../components/navbar";
import axios from "axios";

const defaultImg = "/assets/img/imagem_proposta.png";

const GestaoEmpresasGestor = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [empresas, setEmpresas] = useState([]);
  const [propostasporaceitar, setPropostasPorAceitar] = useState([]);
  const [expandedEmpresa, setExpandedEmpresa] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const [empresaRoleId, setEmpresaRoleId] = useState(null);

  // 1) Descobrir role "Empresas"
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await axios.get("http://localhost:8000/roles");
        const roleEmp = (r.data || []).find((x) =>
          (x?.nome_role || "").toLowerCase().includes("empresa")
        );
        if (!cancelled) setEmpresaRoleId(roleEmp?.roleid ?? 1);
      } catch (e) {
        console.error("Erro a carregar roles:", e);
        if (!cancelled) setEmpresaRoleId(1);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // 2) Empresas
  useEffect(() => {
    if (empresaRoleId == null) return;
    let cancelled = false;
    (async () => {
      try {
        const response = await axios.get("http://localhost:8000/users");
        const empresasData = (response.data || []).filter(
          (u) => Number(u.roleid) === Number(empresaRoleId)
        );
        if (!cancelled) setEmpresas(empresasData);
      } catch (err) {
        console.error("Erro ao buscar empresas:", err);
        if (!cancelled) setError("Erro ao carregar empresas");
      }
    })();
    return () => { cancelled = true; };
  }, [empresaRoleId]);

  // 3) Propostas por aceitar
  const fetchPropostasPorAceitar = async () => {
    try {
      const response = await axios.get("http://localhost:8000/propostas");
      const propostasData = (response.data || []).filter(
        (proposta) => proposta.validada === false
      );
      setPropostasPorAceitar(propostasData);
    } catch (err) {
      console.error("Erro ao buscar propostas:", err);
      setError("Erro ao carregar propostas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPropostasPorAceitar();
  }, []);

  const getPropostasForEmpresa = (empresaId) =>
    propostasporaceitar.filter((p) => p.id_empresa === empresaId);

  const toggleDropdown = (empresaId) =>
    setExpandedEmpresa((prev) => (prev === empresaId ? null : empresaId));

  const handleVerProposta = (propostaId) => {
    window.location.href = `/gestor/proposta/${propostaId}`;
  };

  const aprovarProposta = async (id) => {
    try {
      await axios.put(`http://localhost:8000/propostas/${id}/aprovar`);
      await fetchPropostasPorAceitar();
    } catch (e) {
      console.error("Erro ao aprovar proposta:", e);
      alert("Não foi possível aprovar a proposta.");
    }
  };

  const rejeitarProposta = async (id) => {
    try {
      await axios.put(`http://localhost:8000/propostas/${id}/rejeitar`);
      await fetchPropostasPorAceitar();
    } catch (e) {
      console.error("Erro ao rejeitar proposta:", e);
      alert("Não foi possível rejeitar a proposta.");
    }
  };

  // filtros
  const filteredEmpresas = empresas.filter(
    (empresa) =>
      (empresa.nome_user || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (empresa.email || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="gestor-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
        <SidebarGestor activePage="gestao-empresas" />
        <div className="gestor-page">
          <Navbar onSearch={setSearchTerm} />
          <div className="gestor-main no-padding">
            <div className="gestor-loading">Carregando...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gestor-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
        <SidebarGestor activePage="gestao-empresas" />
        <div className="gestor-page">
          <Navbar onSearch={setSearchTerm} />
          <div className="gestor-main no-padding">
            <div className="gestor-error">{error}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gestor-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      <SidebarGestor activePage="gestao-empresas" />
      <div className="gestor-page">
        <Navbar onSearch={setSearchTerm} />

        <div className="gestor-main no-padding">
          {/* CONTEÚDO + TÍTULO DENTRO */}
          <div className="gestor-conteudo-empresas">
            <h3 className="gestor-title-empresas">Gestão de Empresas</h3>

            <div className="gestor-empresas-table">
              {/* Header */}
              <div className="gestor-empresas-header">
                <div className="gestor-header-col"><span>Empresa</span></div>
                <div className="gestor-header-col"><span>Email</span></div>
              </div>

              {/* Body */}
              <div className="gestor-empresas-body">
                {filteredEmpresas.length > 0 ? (
                  filteredEmpresas.map((empresa) => {
                    const empresaPropostas = getPropostasForEmpresa(empresa.user_id);
                    const isExpanded = expandedEmpresa === empresa.user_id;

                    return (
                      <div key={empresa.user_id} className="gestor-empresa-container">
                        <div className="gestor-empresa-row">
                          {/* Coluna 1 — Empresa + contador/botão */}
                          <div className="gestor-empresa-info">
                            <div className="gestor-empresa-icon"><Building size={20} /></div>

                            <div className="gestor-empresa-details">
                              <p className="gestor-empresa-nome">{empresa.nome_user}</p>
                              <p className="gestor-empresa-tipo">Empresa</p>

                              <div className="gestor-empresa-data">
                                <span>{empresaPropostas.length} proposta(s)</span>
                                <button
                                  className="gestor-dropdown-btn"
                                  onClick={() => toggleDropdown(empresa.user_id)}
                                  disabled={empresaPropostas.length === 0}
                                  title={isExpanded ? "Fechar" : "Abrir"}
                                >
                                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Coluna 2 — Email */}
                          <div className="gestor-empresa-email">
                            <span>{empresa.email}</span>
                          </div>
                        </div>

                        {/* Dropdown das propostas */}
                        {isExpanded && (
                          <div className="gestor-dropdown-content">
                            {empresaPropostas.length > 0 ? (
                              <div className="gestor-propostas-list">
                                <div className="gestor-propostas-header">
                                  <h4>Propostas Submetidas</h4>
                                </div>

                                {empresaPropostas.map((proposta) => (
                                  <div key={proposta.id_proposta} className="gestor-proposta-card">
                                    <div className="gestor-proposta-image">
                                      <img
                                        src={
                                          proposta.photo_path
                                            ? `http://localhost:8000/uploads/${proposta.photo_path}`
                                            : defaultImg
                                        }
                                        alt={proposta.titulo || "Proposta"}
                                        onError={(e) => { e.currentTarget.src = defaultImg; }}
                                      />
                                    </div>

                                    <div className="gestor-proposta-details">
                                      <h5 className="gestor-proposta-title">{proposta.titulo || "Título da Proposta"}</h5>
                                      <p className="gestor-proposta-category">
                                        {proposta.categoria || "Categoria da Proposta"}
                                      </p>
                                    </div>

                                    <div className="gestor-proposta-actions">
                                      <button
                                        className="gestor-link-btn"
                                        onClick={() => handleVerProposta(proposta.id_proposta)}
                                      >
                                        Ver Proposta
                                      </button>

                                      <button
                                        className="gestor-approve-btn"
                                        onClick={() => aprovarProposta(proposta.id_proposta)}
                                      >
                                        <Check size={16} />
                                        Aprovar
                                      </button>

                                      <button
                                        className="gestor-reject-btn"
                                        onClick={() => rejeitarProposta(proposta.id_proposta)}
                                      >
                                        <X size={16} />
                                        Rejeitar
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="gestor-no-propostas">
                                <p>Nenhuma proposta por aceitar</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="gestor-no-empresas">
                    <p>Nenhuma empresa encontrada</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* /conteúdo */}
        </div>
      </div>
    </div>
  );
};

export default GestaoEmpresasGestor;
