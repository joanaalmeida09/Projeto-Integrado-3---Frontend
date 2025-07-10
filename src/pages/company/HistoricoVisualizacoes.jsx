import React from "react";
import Navbar from "../../components/navbar";
import SidebarCompany from "./SidebarCompany";
import "./paginaCompany.css"; // reutilizamos os estilos já existentes

function HistoricoVisualizacoes() {
  return (
    <div className="pagina-company-conteudo">
      <Navbar />
      <SidebarCompany />

      <div className="pagina-company-main">
        <div className="topo-company">
          <h2 className="titulo-company">Histórico de Visualizações</h2>
        </div>
      </div>
    </div>
  );
}

export default HistoricoVisualizacoes;
