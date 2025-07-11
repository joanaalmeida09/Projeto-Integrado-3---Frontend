import React, { useEffect, useState } from "react";
import "./gestaogestores.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import axios from "axios";
import { ChevronDown, ChevronUp, User2Icon } from "lucide-react";
import defaultImage from "../../../public/assets/img/imagem_proposta.png";

const GestaoGestores = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [gestores, setGestores] = useState([]);
  const [propostas, setPropostas] = useState([]);
  const [expandedEmpresa, setExpandedEmpresa] = useState(null);

  const getPropostasForGestor = (gestorId) => {
    return propostas.filter(
      (proposta) => proposta.user_id === gestorId
    );
  };

  const toggleDropdown = (gestorId) => {
    setExpandedEmpresa(expandedEmpresa === gestorId ? null : gestorId);
  };


  // Fetch gestores
  useEffect(() => {
    const fetchGestores = async () => {
      try {
        const response = await axios.get("http://localhost:8000/users");
        const filteredGestores = response.data.filter((g) => g.roleid === 3);
        console.log("Gestores:", filteredGestores);
        setGestores(filteredGestores);
      } catch (error) {
        console.error("Erro ao buscar gestores:", error);
      }
    };
    fetchGestores();
  }, []);

  // Fetch propostas when gestores are loaded
  useEffect(() => {
    if (!gestores || gestores.length === 0) return;
    
    const fetchPropostas = async () => {
      try {
        const res = await axios.get("http://localhost:8000/propostas");
        console.log("Todas as Propostas:", res.data);
        console.log("Gestores:", gestores);
        
        // Add null check for res.data
        if (!res.data || !Array.isArray(res.data)) {
          console.error("Invalid response data");
          return;
        }
        
        const gestorIds = gestores.map(g => g.user_id);
        const propostasDeGestores = res.data.filter(
          (proposta) => proposta && gestorIds.includes(proposta.user_id)
        );
        
        console.log("Propostas de Gestores:", propostasDeGestores);
        setPropostas(propostasDeGestores);
      } catch (error) {
        console.error("Erro ao buscar propostas:", error);
        // Optional: Set error state or show user-friendly message
        setPropostas([]); // Clear propostas on error
      }
    };
    
    fetchPropostas();
  }, [gestores]);

  // Filter gestores based on search term
  const filteredGestores = gestores.filter((gestor) =>
    gestor.nome_user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gestor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-page-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      {/* Sidebar */}
      <SidebarAdmin activePage="gestao-gestores" />

      <div className="admin-page">
        {/* Navbar com pesquisa */}
        <Navbar onSearch={setSearchTerm} />

        {/* Conteúdo */}
        <div className="main-content no-padding">
          <h3 className="titulo-gestores">Gestão de Gestores</h3>
          <div className="conteudo-gestores">
            <div className="empresas-table">
              {/* Table Header */}
              <div className="empresas-header">
                <div className="header-col">
                  <span>Gestor</span>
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
                {filteredGestores.length > 0 ? (
                  filteredGestores.map((gestor) => {
                    const gestorPropostas = getPropostasForGestor(gestor.user_id);
                    const isExpanded = expandedEmpresa === gestor.user_id;

                    return (
                      <div key={gestor.user_id} className="empresa-container">
                        <div className="empresa-row">
                          <div className="empresa-info">
                            <div className="empresa-icon">
                              <User2Icon size={20} />
                            </div>
                            <div className="empresa-details">
                              <p className="empresa-nome">
                                {gestor.nome_user}
                              </p>
                              <p className="empresa-tipo">Gestor</p>
                            </div>
                          </div>
                          <div className="empresa-email">
                            <span>{gestor.email}</span>
                          </div>
                          <div className="empresa-propostas-count">
                            <span>{gestorPropostas.length} proposta(s)</span>
                            <button
                              className="dropdown-btn"
                              onClick={() => toggleDropdown(gestor.user_id)}
                              disabled={gestorPropostas.length === 0}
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
                            {gestorPropostas.length > 0 ? (
                              <div className="propostas-list">
                                <div className="propostas-header">
                                  <h4>Propostas Submetidas</h4>
                                </div>
                                {gestorPropostas.map((proposta) => (
                                  <div
                                    key={proposta.id_proposta}
                                    className="proposta-card"
                                  >
                                    <div className="proposta-image">
                                      <img
                                        src={
                                          proposta.photo_path
                                            ? `http://localhost:8000/uploads/${proposta.photo_path}`
                                            : defaultImage
                                        }
                                        alt={proposta.titulo || "Proposta"}
                                        onError={(e) => {
                                          e.target.src = defaultImage;
                                        }}
                                      />
                                    </div>
                                    <div className="proposta-details">
                                      <h5 className="proposta-title">
                                        {proposta.titulo || "Título da Proposta"}
                                      </h5>
                                      <p className="proposta-category">
                                        {proposta.descricao || "Categoria da Proposta"}
                                      </p>
                                    </div>
                                    <div className="proposta-actions">
                                      <button
                                        className="btn-ver-proposta"
                                        onClick={() =>
                                          (window.location.href = `/proposta/${proposta.id_proposta}`)
                                        }
                                      >
                                        Ver Proposta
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
                    <p>Nenhum gestor encontrado</p>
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

export default GestaoGestores;