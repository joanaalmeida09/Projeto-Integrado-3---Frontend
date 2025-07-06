import React from 'react';
import './BootstrapCard.css';

const BootstrapCard = ({ photoUrl, title, description, id = '' }) => {
  console.log("URL da foto:", photoUrl);
  if (!photoUrl) {
    photoUrl = '/assets/img/imagem_proposta.png';
  }else{
     photoUrl = 'http://localhost:8000/uploads/' + photoUrl;
  }

  return (
    <div
      className="card shadow-sm border-0 d-flex flex-column justify-content-between"
      style={{
        width: '20rem',
        borderRadius: '12px',
        overflow: 'hidden',
        minHeight: '100%', // Garante altura estável
      }}
    >
      <img
        className="card-img-top"
        src={photoUrl}
        alt="Imagem da Proposta"
        style={{
          height: '180px',
          objectFit: 'cover',
        }}
      />
      <div className="card-body flex-grow-1 d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title mb-1">{title}</h5>
          <p className="card-text text-muted">{description}</p>
        </div>
      </div>

      {/* Botão tipo rodapé */}
      <a
        href={`/proposta/${id}`}
        className="btn-card-footer text-white text-center"
      >
        Ver Proposta
      </a>
    </div>
  );
};

export default BootstrapCard;
