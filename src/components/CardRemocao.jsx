import React from 'react';
import './CardRemocao.css';

const CardRemocao = ({ nome, curso, papel, imagem, onRemover }) => {
  return (
    <div className="aluno-card"> {/* Reutilizamos a mesma classe */}
      <img src={imagem} alt="Foto de perfil" className="aluno-foto" />

      <div className="aluno-info">
        <h3 className="aluno-nome">{nome}</h3>
        <p className="aluno-papel">{papel}</p>
      </div>

      <div className="aluno-curso">{curso}</div>

      <div className="aluno-botoes">
        <button className="btn-remover" onClick={onRemover}>
          Remover Conta
        </button>
      </div>
    </div>
  );
};

export default CardRemocao;
