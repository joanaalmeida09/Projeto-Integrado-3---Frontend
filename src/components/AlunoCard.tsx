import React from 'react';
import './AlunoCard.css';

interface AlunoCardProps {
  nome: string;
  curso: string;
  papel: string;
  imagem: string;
  onEditar: () => void;
  onVisualizar: () => void;
}

const AlunoCard: React.FC<AlunoCardProps> = ({
  nome,
  curso,
  papel,
  imagem,
  onEditar,
  onVisualizar,
}) => {
  return (
    <div className="aluno-card">
      <img src={imagem} alt="Foto de perfil" className="aluno-foto" />
      <div className="aluno-info">
        <h3 className="aluno-nome">{nome}</h3>
        <p className="aluno-papel">{papel}</p>
      </div>
      <div className="aluno-curso">{curso}</div>
      <div className="aluno-botoes">
        <button className="btn-editar" onClick={onEditar}>
          Editar Aluno
        </button>
        <button className="btn-visualizar" onClick={onVisualizar}>
          Visualizar Perfil
        </button>
      </div>
    </div>
  );
};

export default AlunoCard;
