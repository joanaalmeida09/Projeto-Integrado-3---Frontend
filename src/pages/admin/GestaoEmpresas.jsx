import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Building } from "lucide-react";
import "./gestaoempresas.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import axios from "axios";
import defaultImg from "../../../public/assets/img/imagem_proposta.png"; // Importando imagem padrão

const GestaoEmpresas = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [empresas, setEmpresas] = useState([]);
  const [propostasporaceitar, setPropostasPorAceitar] = useState([]);
  const [expandedEmpresa, setExpandedEmpresa] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmpresas = async () => {
      try {
        const response = await axios.get("http://localhost:8000/users");
        const empresasData = response.data.filter(
          (empresa) => empresa.roleid === 1
        );
        setEmpresas(empresasData);
      } catch (error) {
        console.error("Erro ao buscar empresas:", error);
        setError("Erro ao carregar empresas");
      }
    };
    fetchEmpresas();
  }, []);

  useEffect(() => {
    const fetchPropostasPorAceitar = async () => {
      try {
        const response = await axios.get("http://localhost:8000/propostas");
        const propostasData = response.data.filter(
          (proposta) => proposta.validada === false
        );
        setPropostasPorAceitar(propostasData);
      } catch (error) {
        console.error("Erro ao buscar propostas por aceitar:", error);
        setError("Erro ao carregar propostas");
      } finally {
        setLoading(false);
      }
    };
    fetchPropostasPorAceitar();
  }, []);

 const aprovarProposta = (proposta) => async () => {
  try {
    await axios.put(`http://localhost:8000/propostas/${proposta.id_proposta}`, {
      validada: true
    });

    await axios.post("http://localhost:8000/notificacoes", {
user_id: proposta.id_empresa, // CERTO
      titulonotificacao: "Proposta Aprovada",
      descricao: `A proposta "${proposta.titulo}" foi aprovada pelo administrador.`,
      alvo_notificacao: "Empresa"
    });

      setPropostasPorAceitar((prev) =>
        prev.filter((p) => p.id_proposta !== proposta.id_proposta)
      );
      alert("Proposta aprovada com sucesso!");
    } catch (error) {
      console.error("Erro ao aprovar proposta:", error);
      alert("Erro ao aprovar proposta. Tente novamente.");
    }
  };

const rejeitarProposta = (proposta) => async () => {
  try {
    await axios.post("http://localhost:8000/notificacoes", {
user_id: proposta.id_empresa, // CERTO
      titulonotificacao: "Proposta Rejeitada",
      descricao: `A proposta "${proposta.titulo}" foi rejeitada pelo administrador.`,
      alvo_notificacao: "Empresa"
    });

      await axios.delete(`http://localhost:8000/propostaCompetenciasRoute/${proposta.id_proposta}`);
      await axios.delete(`http://localhost:8000/propostas/${proposta.id_proposta}`);

      setPropostasPorAceitar((prev) =>
        prev.filter((p) => p.id_proposta !== proposta.id_proposta)
      );
      alert("Proposta rejeitada com sucesso!");
    } catch (error) {
      console.error("Erro ao rejeitar proposta:", error);
      alert("Erro ao rejeitar proposta. Tente novamente.");
    }
  };

  
  const getPropostasForEmpresa = (empresaId) => {
    return propostasporaceitar.filter(
      (proposta) => proposta.id_empresa === empresaId
    );
  };

  
  const toggleDropdown = (empresaId) => {
    setExpandedEmpresa(expandedEmpresa === empresaId ? null : empresaId);
  };

  // Function to handle navigation
  const handleVerProposta = (propostaId) => {
    window.location.href = `/proposta/${propostaId}`;
  };


  const filteredEmpresas = empresas.filter(
    (empresa) =>
      empresa.nome_user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      empresa.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div
        className="admin-page-wrapper"
        style={{ display: "flex", backgroundColor: "#F6F7F9" }}
      >
        <SidebarAdmin activePage="gestao-empresas" />
        <div className="admin-page">
          <Navbar onSearch={setSearchTerm} />
          <div className="main-content no-padding">
            <div className="loading">Carregando...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="admin-page-wrapper"
        style={{ display: "flex", backgroundColor: "#F6F7F9" }}
      >
        <SidebarAdmin activePage="gestao-empresas" />
        <div className="admin-page">
          <Navbar onSearch={setSearchTerm} />
          <div className="main-content no-padding">
            <div className="error">{error}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="admin-page-wrapper"
      style={{ display: "flex", backgroundColor: "#F6F7F9" }}
    >
      {/* Sidebar */}
      <SidebarAdmin activePage="gestao-empresas" />

      {/* Conteúdo principal */}
      <div className="admin-page">
        {/* Navbar reutilizável */}
        <Navbar onSearch={setSearchTerm} />

        {/* Conteúdo principal */}
        <div className="main-content no-padding">
          <h3 className="titulo-empresas">Gestão de Empresas</h3>

          <div className="conteudo-empresas">
            <div className="empresas-table">
              {/* Table Header */}
              <div className="empresas-header">
                <div className="header-col">
                  <span>Empresa</span>
                </div>
                <div className="header-col">
                  <span>Email</span>
                </div>
                <div className="header-col">
                  <span>Propostas</span>
                </div>
              </div>

              {/* Table Body */}
              <div className="empresas-body">
                {filteredEmpresas.length > 0 ? (
                  filteredEmpresas.map((empresa) => {
                    const empresaPropostas = getPropostasForEmpresa(
                      empresa.user_id
                    );
                    const isExpanded = expandedEmpresa === empresa.user_id;

                    return (
                      <div key={empresa.user_id} className="empresa-container">
                        <div className="empresa-row">
                          <div className="empresa-info">
                            <div className="empresa-icon">
                              <Building size={20} />
                            </div>
                            <div className="empresa-details">
                              <p className="empresa-nome">
                                {empresa.nome_user}
                              </p>
                              <p className="empresa-tipo">Empresa</p>
                            </div>
                          </div>
                          <div className="empresa-email">
                            <span>{empresa.email}</span>
                          </div>
                          <div className="empresa-propostas-count">
                            <span>{empresaPropostas.length} proposta(s)</span>
                            <button
                              className="dropdown-btn"
                              onClick={() => toggleDropdown(empresa.user_id)}
                              disabled={empresaPropostas.length === 0}
                            >
                              {isExpanded ? (
                                <ChevronUp size={16} />
                              ) : (
                                <ChevronDown size={16} />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Dropdown Content */}
                        {isExpanded && (
                          <div className="dropdown-content">
                            {empresaPropostas.length > 0 ? (
                              <div className="propostas-list">
                                <div className="propostas-header">
                                  <h4>Propostas Submetidas</h4>
                                </div>
                                {empresaPropostas.map((proposta) => (
                                  <div
                                    key={proposta.id_proposta}
                                    className="proposta-card"
                                  >
                                    <div className="proposta-image">
                                      <img
                                        src={
                                          proposta.photo_path
                                            ? `http://localhost:8000/uploads/${proposta.photo_path}`
                                            : defaultImg
                                        }
                                        alt={proposta.titulo || "Proposta"}
                                        onError={(e) => {
                                          e.target.src = defaultImg;
                                        }}
                                      />
                                    </div>
                                    <div className="proposta-details">
                                      <h5 className="proposta-title">
                                        {proposta.titulo ||
                                          "Título da Proposta"}
                                      </h5>
                                      <p className="proposta-category">
                                        {proposta.categoria ||
                                          "Categoria da Proposta"}
                                      </p>
                                    </div>
                                    <div className="proposta-actions">
                                      <button
                                        className="btn-ver-proposta"
                                        onClick={() =>
                                          handleVerProposta(proposta.id_proposta)
                                        }
                                      >
                                        Ver Proposta
                                      </button>
                                      <button
                                        className="btn-aprovar"
                                        onClick={() => aprovarProposta(proposta)}
                                      >
                                        Aprovar Proposta
                                      </button>
                                      <button
                                        className="btn-rejeitar"
                                        onClick={() => rejeitarProposta(proposta)}
                                      >
                                        Rejeitar Proposta
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="no-propostas">
                                <p>Nenhuma proposta por aceitar</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="no-empresas">
                    <p>Nenhuma empresa encontrada</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestaoEmpresas;