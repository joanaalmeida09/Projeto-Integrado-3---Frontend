import React from 'react';
import './BootstrapCard.css';
import { useNavigate } from 'react-router-dom';

const BootstrapCard = ({
  photoUrl,
  title,
  description,
  id = '',
  children,
  mostrarChildren = true
}) => {
  const navigate = useNavigate();

  const fullPhotoUrl = photoUrl
    ? `http://localhost:8000/uploads/${photoUrl}`
    : '/assets/img/imagem_proposta.png';

  const handleClick = () => {
    const userData = JSON.parse(localStorage.getItem('userData'));
    const role = userData?.nome_role?.toLowerCase();

    if (role === 'administrador' || role === 'empresas') {
      navigate(`/proposta/${id}`);
    } else if (role === 'aluno/ex-aluno') {
      navigate(`/proposta-estudante/${id}`);
    } else {
      alert('Tipo de utilizador não autorizado a ver propostas.');
    }
  };

  return (
    <div
      className="card shadow-sm border-0 d-flex flex-column justify-content-between"
      style={{
        width: '19rem',
        borderRadius: '12px',
        overflow: 'hidden',
        minHeight: '100%',
        position: 'relative',
      }}
    >
      <img
        className="card-img-top"
        src={fullPhotoUrl}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = '/assets/img/imagem_proposta.png';
        }}
        alt="Imagem da Proposta"
        style={{ height: '180px', objectFit: 'cover' }}
      />

      <div className="card-body flex-grow-1 d-flex flex-column justify-content-between">
        <div>
          <div className="card-title-wrapper">
            <h5 className="card-title mb-1">{title}</h5>
            {children && mostrarChildren !== false && (
              <div className="star-wrapper">{children}</div>
            )}

          </div>
          <p className="card-text text-muted">{description}</p>
        </div>
      </div>

      <button
        onClick={handleClick}
        className="btn-card-footer text-white text-center"
      >
        Ver Proposta
      </button>
    </div>
  );
};

export default BootstrapCard;
