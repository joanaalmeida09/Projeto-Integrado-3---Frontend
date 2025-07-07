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
  // Function to determine the edit button text based on the role
  const getEditButtonText = () => {
    if (papel === "Estudante") {
      return "Editar Aluno";
    } else if (papel === "Empresa") {
      return "Editar Empresa";
    } else if (papel === "Gestor de Departamento") {
      return "Editar Gestor";
    }
    return "Editar";
  };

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
          {getEditButtonText()}
        </button>
        <button className="btn-visualizar" onClick={onVisualizar}>
          Visualizar Perfil
        </button>
      </div>
    </div>
  );
};

export default AlunoCard;