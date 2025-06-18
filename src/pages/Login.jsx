import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="login-overlay">
      <div className="login-modal">
        <h5 className="text-center fw-bold mb-1">Iniciar Sessão</h5>
        <p className="text-center small mb-4 text-muted">
          Insira o seu Email e a Palavra-Passe para continuar
        </p>

        <div className="mb-3">
          <label className="form-label">Perfil</label>
          <select className="form-select">
            <option>Escolher...</option>
            <option>Estudante</option>
            <option>Empresa</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Utilizador</label>
          <input type="text" className="form-control input-gray" placeholder="Escreva algo..." />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control input-gray" placeholder="Escreva algo..." />
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <button className="btn btn-link text-blue p-0">Repor Senha</button>
          <button
            className="btn btn-primary-custom px-4"
            onClick={() => navigate('/admin')}
          >
            Entrar
          </button>
        </div>

        <div className="text-center">
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Voltar à Página Inicial
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
