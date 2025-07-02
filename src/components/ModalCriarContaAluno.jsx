import React from "react";
import "./ModalCriarContaAluno.css";

const ModalCriarContaAluno = ({ onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Criar Conta</h2>

        <input className="modal-input" type="text" placeholder="Nome Utilizador" disabled value="Aluno1estgv" />
        <input className="modal-input" type="text" placeholder="Perfil" disabled value="Estudante" />
        <input className="modal-input" type="text" placeholder="Curso" disabled value="Engenharia Informática" />
        <input className="modal-input" type="password" placeholder="Palavra–Passe" disabled value="••••••" />

        <button className="modal-submit-btn" disabled>Criar conta</button>

        <span className="modal-close" onClick={onClose}>×</span>
      </div>
    </div>
  );
};

export default ModalCriarContaAluno;
