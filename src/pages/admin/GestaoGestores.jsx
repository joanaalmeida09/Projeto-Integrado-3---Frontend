import React, { useEffect, useState, useMemo } from "react";
import "./gestaogestores.css";
import SidebarAdmin from "../../components/SidebarAdmin";
import Navbar from "../../components/navbar";
import axios from "axios";
import { ChevronDown, ChevronUp, User2Icon } from "lucide-react";
import defaultImage from "../../../public/assets/img/imagem_proposta.png";

const API = "http://localhost:8000";

const GestaoGestores = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [gestores, setGestores] = useState([]);
  const [propostas, setPropostas] = useState([]);
  const [expandedGestor, setExpandedGestor] = useState(null);

  // mapa: { [gestorId]: notificacoesDeHoje[] }
  const [atividadePorGestor, setAtividadePorGestor] = useState({});

  // início do dia (ISO) — usado no filtro "from"
  const todayStartISO = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.toISOString();
  }, []);

  // ---- carregar gestores (role 3)
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API}/users`);
        const onlyGestores = (Array.isArray(res.data) ? res.data : []).filter(u => Number(u.roleid) === 3);
        setGestores(onlyGestores);
      } catch (e) {
        console.error("Erro ao buscar gestores:", e);
      }
    })();
  }, []);

  // ---- carregar propostas (para o quadro “Propostas Submetidas”)
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API}/propostas`);
        const arr = Array.isArray(res.data) ? res.data : [];
        setPropostas(arr);
      } catch (e) {
        console.error("Erro ao buscar propostas:", e);
      }
    })();
  }, []);

  // auxiliar: propostas por gestor
  const getPropostasForGestor = (gestorId) =>
    propostas.filter((p) => Number(p.user_id) === Number(gestorId));

  // abre/fecha card do gestor — e só aqui vai buscar a atividade real de HOJE
  const toggleDropdown = async (gestorId) => {
    const isOpening = expandedGestor !== gestorId;
    setExpandedGestor(isOpening ? gestorId : null);

    if (!isOpening) return; // fechou, não faz fetch

    // se ainda não temos a atividade de hoje deste gestor, vai buscar agora
    if (!atividadePorGestor[gestorId]) {
      try {
        const res = await axios.get(`${API}/notificacoes/user/${gestorId}`, {
          params: {
            alvo: "GESTOR_LOG",    // só os logs de ação de gestor
            from: todayStartISO,   // a partir das 00:00 de hoje
            limit: 100
          }
        });
        const lista = Array.isArray(res.data) ? res.data : [];
        setAtividadePorGestor((prev) => ({ ...prev, [gestorId]: lista }));
      } catch (e) {
        console.error("Erro a buscar atividade do gestor:", e);
        setAtividadePorGestor((prev) => ({ ...prev, [gestorId]: [] }));
      }
    }
  };

  // pesquisa por nome/email
  const filteredGestores = gestores.filter((g) =>
    (g.nome_user || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (g.email || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDataHora = (iso) => {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleString();
  };

  return (
    <div className="admin-page-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      <SidebarAdmin activePage="gestao-gestores" />

      <div className="admin-page">
        <Navbar onSearch={setSearchTerm} />

        <div className="main-content no-padding">
          <h3 className="titulo-gestores">Gestão de Gestores</h3>

          <div className="conteudo-gestores">
            <div className="empresas-table">
              {/* Cabeçalho */}
              <div className="empresas-header">
                <div className="header-col"><span>Gestor</span></div>
                <div className="header-col"><span>Email</span></div>
                <div className="header-col"><span>Propostas / Atividade</span></div>
              </div>

              {/* Corpo */}
              <div className="empresas-body">
                {filteredGestores.length > 0 ? (
                  filteredGestores.map((gestor) => {
                    const gestorId = gestor.user_id;
                    const gestorPropostas = getPropostasForGestor(gestorId);
                    const isExpanded = expandedGestor === gestorId;
                    const atividadesHoje = atividadePorGestor[gestorId] || [];
                    const totalHoje = atividadesHoje.length;

                    return (
                      <div key={gestorId} className="empresa-container">
                        <div className="empresa-row">
                          <div className="empresa-info">
                            <div className="empresa-icon">
                              <User2Icon size={20} />
                            </div>
                            <div className="empresa-details">
                              <p className="empresa-nome">{gestor.nome_user}</p>
                              <p className="empresa-tipo">Gestor</p>
                            </div>
                          </div>

                          <div className="empresa-email">
                            <span>{gestor.email}</span>
                          </div>

                          <div className="empresa-propostas-count">
                            <span>
                              {gestorPropostas.length} proposta(s) · {totalHoje} atividade(s)
                            </span>
                            <button
                              className="dropdown-btn"
                              onClick={() => toggleDropdown(gestorId)}
                              // deixa sempre permitir abrir: mesmo sem propostas, ainda pode ter logs
                            >
                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                          </div>
                        </div>

                        {/* Dropdown */}
                        {isExpanded && (
                          <div className="dropdown-content">
                            <div className="propostas-list">
                              <div className="propostas-header">
                                <h4>Atividade de Hoje</h4>
                              </div>

                              {totalHoje === 0 ? (
                                <div className="no-propostas">
                                  <p>Sem atividade hoje.</p>
                                </div>
                              ) : (
                                <ul style={{ marginLeft: '1rem' }}>
                                  {atividadesHoje.map((n) => (
                                    <li key={n.id_notificacao} style={{ marginBottom: 6 }}>
                                      <strong>{formatDataHora(n.createdAt)}</strong> — {n.descricao || n.titulonotificacao}
                                    </li>
                                  ))}
                                </ul>
                              )}

                              <div className="propostas-header" style={{ marginTop: '1rem' }}>
                                <h4>Propostas Submetidas</h4>
                              </div>

                              {gestorPropostas.length === 0 ? (
                                <div className="no-propostas">
                                  <p>Nenhuma proposta.</p>
                                </div>
                              ) : (
                                gestorPropostas.map((proposta) => (
                                  <div key={proposta.id_proposta} className="proposta-card">
                                    <div className="proposta-image">
                                      <img
                                        src={
                                          proposta.photo_path
                                            ? `${API}/uploads/${proposta.photo_path}`
                                            : defaultImage
                                        }
                                        alt={proposta.titulo || "Proposta"}
                                        onError={(e) => { e.currentTarget.src = defaultImage; }}
                                      />
                                    </div>
                                    <div className="proposta-details">
                                      <h5 className="proposta-title">{proposta.titulo || "Título da Proposta"}</h5>
                                      <p className="proposta-category">{proposta.descricao || ""}</p>
                                    </div>
                                    <div className="proposta-actions">
                                      <button
                                        className="btn-ver-proposta"
                                        onClick={() => (window.location.href = `/proposta/${proposta.id_proposta}`)}
                                      >
                                        Ver Proposta
                                      </button>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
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
