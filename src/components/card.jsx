import React, { useMemo, useState, useEffect } from 'react';
import './BootstrapCard.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

const API_BASE = 'http://localhost:8000/favoritos';

const BootstrapCard = ({
  photoUrl,
  title,
  description,
  id = '',
  deadline,
  defaultSaved,
  onSavedChange,

  // opcionais
  context,                  // 'student' | 'company' | 'admin'
  showSave,                 // override do botão Guardar
  companyPathFn,            // (id) => string -> rota de detalhes para empresa/admin

  children                  // 👉 volta a aparecer ao lado do título (ex.: botão Ocultar)
}) => {
  const navigate = useNavigate();

  const userData = useMemo(() => {
    try { return JSON.parse(localStorage.getItem('userData')); }
    catch { return null; }
  }, []);
  const userId = userData?.user_id;
  const role = (userData?.nome_role || '').toLowerCase();

  const deducedContext =
    context ||
    (role.includes('aluno') ? 'student'
      : role.includes('empresa') ? 'company'
      : role.includes('admin') ? 'admin'
      : 'student');

  const canShowSave = (typeof showSave === 'boolean')
    ? showSave
    : deducedContext === 'student';

  const fullPhotoUrl = photoUrl
    ? `http://localhost:8000/uploads/${photoUrl}`
    : '/assets/img/imagem_proposta.png';

  const [isSaved, setIsSaved] = useState(!!defaultSaved);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!canShowSave) return;
    if (!userId || !id || defaultSaved !== undefined) return;
    axios.get(`${API_BASE}/${userId}`)
      .then(res => {
        const list = Array.isArray(res.data) ? res.data : [];
        const saved = list.some(p => Number(p.id_proposta ?? p.ID_PROPOSTA ?? p.id) === Number(id));
        setIsSaved(saved);
      })
      .catch(err => console.error('[GET favoritos]', err));
  }, [canShowSave, userId, id, defaultSaved]);

  const handleClick = () => {
    if (deducedContext === 'student') {
      navigate(`/proposta-estudante/${id}`);
      return;
    }
    const path = companyPathFn ? companyPathFn(id) : `/proposta/${id}`;
    navigate(path);
  };

  // Badge de estado
  let status = null;
  if (deadline) {
    const prazo = new Date(deadline); prazo.setHours(0,0,0,0);
    const hoje  = new Date();        hoje.setHours(0,0,0,0);
    const d = Math.ceil((prazo - hoje) / (1000 * 60 * 60 * 24));
    if (d <= 0) status = { cls: 'red', label: 'Expirado' };
    else if (d <= 7) status = { cls: 'yellow', label: 'A terminar' };
    else status = { cls: 'green', label: 'Ativo' };
  }

  // Favoritos (apenas estudante por omissão)
  const toggleSave = async (e) => {
    e.stopPropagation();
    if (!userId) { alert('Inicie sessão para usar favoritos.'); return; }
    if (!id) { console.warn('Sem id_proposta'); return; }
    if (saving) return;

    const isAdding = !isSaved;
    const result = await Swal.fire({
      title: isAdding ? 'Guardar nos favoritos?' : 'Remover dos favoritos?',
      text: isAdding
        ? 'Quer guardar esta proposta nos seus favoritos?'
        : 'Tem a certeza que quer remover esta proposta dos seus favoritos?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: isAdding ? 'Sim, quero' : 'Sim, remover',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#3D5278',
      cancelButtonColor: '#9aa3b2'
    });
    if (!result.isConfirmed) return;

    setSaving(true);
    try {
      if (isAdding) {
        await axios.post(`${API_BASE}/add`, { userId, propostaId: id });
        setIsSaved(true);
        onSavedChange?.(true);
        Swal.fire({ icon: 'success', title: 'Guardado!', text: 'Adicionada aos favoritos.', timer: 1400, showConfirmButton: false });
      } else {
        await axios.delete(`${API_BASE}/remove`, { data: { userId, propostaId: id } });
        setIsSaved(false);
        onSavedChange?.(false);
        Swal.fire({ icon: 'success', title: 'Removido', text: 'Removida dos favoritos.', timer: 1200, showConfirmButton: false });
      }
    } catch (err) {
      console.error('Favoritos ERRO ->', err?.response?.status, err?.response?.data || err);
      Swal.fire({ icon: 'error', title: 'Ups...', text: 'Não foi possível atualizar os favoritos.' });
    } finally {
      setSaving(false);
    }
  };

  const label = isSaved ? 'Guardado' : 'Guardar';
  const aria  = isSaved ? 'Remover dos favoritos' : 'Guardar nos favoritos';

  return (
    <div
      className="card shadow-sm border-0 d-flex flex-column justify-content-between"
      style={{ width: '19rem', borderRadius: '12px', overflow: 'hidden', minHeight: '100%', position: 'relative' }}
      onClick={handleClick}
      role="button"
    >
      <div className="card-media-wrapper" style={{ position: 'relative' }}>
        <img
          className="card-img-top"
          src={fullPhotoUrl}
          onError={(e) => { e.target.onerror = null; e.target.src = '/assets/img/imagem_proposta.png'; }}
          alt="Imagem da Proposta"
          style={{ height: '180px', objectFit: 'cover', width: '100%', display: 'block' }}
        />
        {status && (
          <div className={`status-badge ${status.cls}`}>
            <span className="dot" />
            {status.label}
          </div>
        )}
      </div>

      <div className="card-body flex-grow-1 d-flex flex-column">
        {/* Título + ações à direita */}
        <div className="card-title-row">
          <h5 className="card-title mb-1">{title}</h5>

          <div className="right-actions">
            {/* children volta para aqui (ex.: botão Ocultar) */}
            {children}

            {canShowSave && (
              <button
                type="button"
                className={`save-btn ${isSaved ? 'active' : ''}`}
                onClick={toggleSave}
                aria-pressed={isSaved}
                aria-label={aria}
                title={aria}
                disabled={saving}
              >
                <svg
                  className="save-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                <span className="save-label">{label}</span>
              </button>
            )}
          </div>
        </div>

        {/* Descrição */}
        <p className="card-text text-muted">{description}</p>
      </div>

      <div className="btn-card-footer text-white text-center">
        Ver Proposta
      </div>
    </div>
  );
};

export default BootstrapCard;
