import React, { useState, useEffect } from 'react';
import './PropostasOcultas.css';
import Sidebar from '../../components/SidebarAdmin';
import Navbar from '../../components/navbar';
import "./PropostasOcultas.css";

const PropostasOcultas = () => {
  const [propostasOcultas, setPropostasOcultas] = useState([]);

  useEffect(() => {
    const ocultas = JSON.parse(localStorage.getItem('propostasOcultas')) || [];
    setPropostasOcultas(ocultas);
  }, []);

  const mostrarProposta = (id) => {
    const atualizadas = propostasOcultas.filter((p) => p.id !== id);
    localStorage.setItem('propostasOcultas', JSON.stringify(atualizadas));
    setPropostasOcultas(atualizadas);
  };

  return (
    <div className="pagina-ocultas-container">
      <Sidebar />
      <div className="conteudo-ocultas">
        <Navbar />
        <div className="titulo-ocultas-e-topo">
          <h2 className="titulo-ocultas">Propostas Ocultas</h2>
        </div>
        {propostasOcultas.length === 0 ? (
          <p className="texto-sem-propostas">Não há propostas ocultas.</p>
        ) : (
          <div className="grid-ocultas">
            {propostasOcultas.map((proposta) => (
              <div key={proposta.id} className="card-oculta-wrapper">
                <BootstrapCard
                  id={proposta.id}
                  title={proposta.title}
                  description={proposta.description}
                  photoUrl={proposta.photoUrl}
                >
                  <button
                    className="btn-mostrar"
                    onClick={() => mostrarProposta(proposta.id)}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                </BootstrapCard>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PropostasOcultas;
