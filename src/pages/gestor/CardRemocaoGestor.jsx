import React, { useState, useMemo } from "react";
import "./pedidosremocao_gestor.css";

const CardRemocaoGestor = ({ nome, curso, avatar, onRemover }) => {
  const [imgError, setImgError] = useState(false);

  // se avatar vier vazio/indefinido, já força fallback
  const showImage = useMemo(() => Boolean(avatar) && !imgError, [avatar, imgError]);

  return (
    <div className="grem-row">
      <div className="grem-left">
        <div className="grem-avatar">
          {showImage ? (
            <img
              className="grem-avatar-img"
              src={avatar}
              alt={nome || "Avatar"}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="grem-avatar-fallback" aria-hidden="true">
              {/* ícone user (SVG) — não depende de ficheiro */}
              <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff">
                <path d="M12 12c2.76 0 5-2.69 5-6s-2.24-5-5-5-5 2.69-5 6 2.24 5 5 5zm0 2c-4.42 0-8 3.13-8 7v1h16v-1c0-3.87-3.58-7-8-7z"/>
              </svg>
            </div>
          )}
        </div>

        <div className="grem-ident">
          <div className="grem-nome">{nome}</div>
          <div className="grem-role">Estudante</div>
        </div>
      </div>

      <div className="grem-curso">{curso}</div>

      <div className="grem-actions">
        <button className="grem-btn grem-btn--danger" onClick={onRemover}>
          Remover Conta
        </button>
      </div>
    </div>
  );
};

export default CardRemocaoGestor;
