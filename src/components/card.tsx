import React from 'react';

const BootstrapCard = ({ photoUrl, title, description, id = '' }) => {

    if(photoUrl == undefined || photoUrl == null){
        photoUrl = '/assets/img/imagem_proposta.png'
    }

  return (
    <div className="card" style={{ width: '18rem' }}>
      <img className="card-img-top" src={photoUrl} alt="Card image cap" />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
        <a href={`/proposta/${id}`} className="btn btn-primary">Ver Proposta</a>
      </div>
    </div>
  );
};



export default BootstrapCard;
