// src/components/FiltrosPropostas.jsx
import React, { useEffect, useState } from "react";
import "./FiltrosPropostas.css";
import axios from "axios";

const FiltrosPropostas = ({ open, onClose, onApply, propostas }) => {
  const [departamentos, setDepartamentos] = useState([]);
  const [contratos, setContratos] = useState([]);
  const [locais, setLocais] = useState([]);

  const [selDepartamentos, setSelDepartamentos] = useState([]);
  const [selContratos, setSelContratos] = useState([]);
  const [selLocal, setSelLocal] = useState(null);

  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    if (!open) return;

    let cancel = false;
    const fetchData = async () => {
      setLoading(true);
      setErrMsg("");
      try {
        // ⚠️ endpoints corretos segundo o teu server.js
        const [depRes, conRes] = await Promise.all([
          axios.get("http://localhost:8000/departamentos"),
          axios.get("http://localhost:8000/tipo_contrato"),
        ]);

        if (!cancel) {
          setDepartamentos(
            (depRes.data || []).map((d) => ({
              id: d.id_departamento,
              nome: d.nome_departamento,
            }))
          );

          setContratos(
            (conRes.data || []).map((c) => ({
              id: c.id_tipocontrato,
              nome: c.tipocontrato,
            }))
          );
        }
      } catch (err) {
        if (!cancel) setErrMsg("Não foi possível carregar departamentos/contratos.");
        console.error("Erro a carregar filtros:", err);
      } finally {
        // Locais: derivado das propostas atuais
        const uniqLocais = Array.from(
          new Set((propostas || []).map((p) => p.localtrabalho).filter(Boolean))
        );
        if (!cancel) {
          setLocais(uniqLocais);
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      cancel = true;
    };
  }, [open, propostas]);

  const toggle = (arr, setArr, value) => {
    setArr((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const clearAll = () => {
    setSelDepartamentos([]);
    setSelContratos([]);
    setSelLocal(null);
  };

  const apply = () => {
    onApply({
      departamentos: selDepartamentos,
      contratos: selContratos,
      local: selLocal,
    });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="filtros-overlay" onClick={onClose}>
      <div className="filtros-modal" onClick={(e) => e.stopPropagation()}>
        <div className="filtros-header">
          <h3>Filtros</h3>
          <button className="link-clear" onClick={clearAll}>
            Limpar tudo
          </button>
        </div>

        {loading ? (
          <p style={{ padding: 12 }}>A carregar…</p>
        ) : (
          <>
            {!!errMsg && (
              <p style={{ padding: 12, color: "#b91c1c" }}>{errMsg}</p>
            )}

            <div className="filtros-section">
              <div className="filtros-label">Departamento</div>
              <div className="chips-row">
                {departamentos.length ? (
                  departamentos.map((dep) => (
                    <button
                      key={dep.id}
                      className={`chip ${
                        selDepartamentos.includes(dep.id) ? "active" : ""
                      }`}
                      onClick={() =>
                        toggle(selDepartamentos, setSelDepartamentos, dep.id)
                      }
                      title={dep.nome}
                    >
                      {dep.nome}
                    </button>
                  ))
                ) : (
                  <span style={{ color: "#64748b" }}>Sem dados</span>
                )}
              </div>
            </div>

            <div className="filtros-section">
              <div className="filtros-label">Tipo de Contrato</div>
              <div className="chips-row">
                {contratos.length ? (
                  contratos.map((ct) => (
                    <button
                      key={ct.id}
                      className={`chip ${
                        selContratos.includes(ct.id) ? "active" : ""
                      }`}
                      onClick={() =>
                        toggle(selContratos, setSelContratos, ct.id)
                      }
                      title={ct.nome}
                    >
                      {ct.nome}
                    </button>
                  ))
                ) : (
                  <span style={{ color: "#64748b" }}>Sem dados</span>
                )}
              </div>
            </div>

            <div className="filtros-section">
              <div className="filtros-label">Local de Trabalho</div>
              <div className="chips-row">
                {locais.length ? (
                  locais.map((l) => (
                    <button
                      key={l}
                      className={`chip ${selLocal === l ? "active" : ""}`}
                      onClick={() => setSelLocal((prev) => (prev === l ? null : l))}
                      title={l}
                    >
                      {l}
                    </button>
                  ))
                ) : (
                  <span style={{ color: "#64748b" }}>Sem dados</span>
                )}
              </div>
            </div>

            <div className="filtros-footer">
              <button className="btn-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button className="btn-primary" onClick={apply}>
                Aplicar filtros
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FiltrosPropostas;
