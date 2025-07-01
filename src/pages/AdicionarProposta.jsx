import React from "react";
import "./addproposta.css";

const AdicionarProposta = () => {
  return (
    <div className="admin-page">
      <div className="main-content">
        <div className="topo-propostas">
          <h3 className="titulo-propostas">Adicionar Proposta</h3>
        </div>

        <form className="formulario-proposta">
          <div className="form-foto">
            <div className="foto-placeholder">
              <i className="bi bi-image"></i>
              <span>Adicionar Foto</span>
            </div>
          </div>

          <div className="form-linha">
            <label>Nome da Proposta</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Descrição</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Perfil do Candidato</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Tipo de Contrato</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Local de Trabalho</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Prazo para Candidaturas</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Competências Técnicas</label>
            <textarea placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Competências Softskills</label>
            <textarea placeholder="Escreva algo..." />
          </div>

          <h5>Contacto para Entrevista</h5>

          <div className="form-linha">
            <label>Nome</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="form-linha">
            <label>Email</label>
            <input placeholder="Escreva algo..." />
          </div>

          <div className="botoes-form">
            <button type="submit">Adicionar Proposta</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdicionarProposta;
