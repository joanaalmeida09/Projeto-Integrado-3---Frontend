import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FiEye } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import SidebarGestor from "./SidebarGestor";
import Navbar from "../../components/navbar";
import BootstrapCard from "../../components/card";

import "./PropostasOcultasGestor.css";

const API = "http://localhost:8000";

/** Só permite roleid === 3 */
function isUserGestor(ud) {
  if (!ud) return false;
  return Number(ud.roleid) === 3;
}

const PropostasOcultasGestor = () => {
  const navigate = useNavigate();

  // Lê userData
  const userData = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("userData"));
    } catch {
      return null;
    }
  }, []);

  const isGestor = isUserGestor(userData);

  const [lista, setLista] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [loading, setLoading] = useState(false);

  // Buscar propostas ocultas
  useEffect(() => {
    const fetchOcultas = async () => {
      setLoading(true);
      try {
        const r = await axios.get(`${API}/propostas/propostas-todas`);
        const ocultas = (r.data || []).filter((p) => p.is_hidden === true);
        setLista(ocultas);
      } catch (e) {
        console.error("Erro ao buscar propostas ocultas:", e);
      } finally {
        setLoading(false);
      }
    };
    if (isGestor) fetchOcultas();
  }, [isGestor]);

  const reativar = async (id) => {
    try {
      await axios.put(`${API}/propostas/${id}/reativar`);
      alert("Proposta reativada com sucesso");
      // refresh
      const r = await axios.get(`${API}/propostas/propostas-todas`);
      const ocultas = (r.data || []).filter((p) => p.is_hidden === true);
      setLista(ocultas);
    } catch (e) {
      console.error("Erro ao reativar proposta:", e);
    }
  };

  const filtradas = lista.filter((p) =>
    (p.titulo || "").toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div className="goc-wrap">
      <SidebarGestor />

      <div className="goc-page">
        <Navbar onSearch={setPesquisa} />

        <div className="goc-content">
          <h3 className="goc-title">Propostas Ocultas</h3>

          {!userData && (
            <p className="goc-info">
              Não tens sessão iniciada.{" "}
              <button className="goc-link" onClick={() => navigate("/login")}>
                Iniciar sessão
              </button>
            </p>
          )}

          {userData && !isGestor && (
            <p className="goc-info">
              Esta página é exclusiva para utilizadores com o papel de <b>Gestor</b>.
            </p>
          )}

          {userData && isGestor && (
            <>
              {loading ? (
                <p className="goc-info">A carregar…</p>
              ) : (
                <div className="goc-cards">
                  {filtradas.length > 0 ? (
                    filtradas.map((p) => (
                      <BootstrapCard
                        key={p.id_proposta}
                        id={p.id_proposta}
                        title={p.titulo}
                        description={p.descricao}
                        photoUrl={p.photo_path}
                        onClick={() => navigate(`/gestor/proposta/${p.id_proposta}`)}
                      >
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            reativar(p.id_proposta);
                          }}
                          className="goc-btn-eye"
                          title="Reativar Proposta"
                        >
                          <FiEye size={20} />
                        </button>
                      </BootstrapCard>
                    ))
                  ) : (
                    <p className="goc-empty">Não há propostas ocultas.</p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropostasOcultasGestor;
