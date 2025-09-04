// src/components/card.jsx
import React, { useMemo, useState, useEffect } from "react";
import "./BootstrapCard.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { FiTrash2 } from "react-icons/fi";

const API_FAVORITOS = "http://localhost:8000/favoritos";
const API_PROPOSTAS = "http://localhost:8000/propostas";

const BootstrapCard = ({
  photoUrl,
  title,
  description,
  id = "",
  deadline,
  defaultSaved,
  onSavedChange,

  // opcionais
  context, // 'student' | 'company' | 'admin' | 'manager' | 'other'
  showSave, // override do botão Guardar (ignorado se for gestor)
  companyPathFn, // (id) => string -> rota p/ empresa/admin

  onDeleted, // callback após delete (remove da lista)
  children, // ex.: botão Ocultar em modoOcultar (gestor)
}) => {
  const navigate = useNavigate();

  // user data (fallback)
  const userData = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("userData"));
    } catch {
      return null;
    }
  }, []);
  const userId = userData?.user_id;
  const roleId = Number(userData?.roleid);
  const role = (userData?.nome_role || "").toLowerCase();

  const isGestor = role.includes("gestor") || roleId === 3;
  const isAdmin = role.includes("admin") || roleId === 4;

  const deducedContext =
    context?.toLowerCase?.() ||
    (role.includes("aluno")
      ? "student"
      : role.includes("empresa")
      ? "company"
      : role.includes("admin")
      ? "admin"
      : role.includes("gestor")
      ? "manager"
      : "other");

  // Em gestor, nunca mostramos “Guardar”
  const canShowSave =
    deducedContext === "manager"
      ? false
      : typeof showSave === "boolean"
      ? showSave
      : deducedContext === "student";

  const fullPhotoUrl = photoUrl
    ? `http://localhost:8000/uploads/${photoUrl}`
    : "/assets/img/imagem_proposta.png";

  const [isSaved, setIsSaved] = useState(!!defaultSaved);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!canShowSave) return;
    if (!userId || !id || defaultSaved !== undefined) return;
    axios
      .get(`${API_FAVORITOS}/${userId}`)
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [];
        const saved = list.some(
          (p) => Number(p.id_proposta ?? p.ID_PROPOSTA ?? p.id) === Number(id)
        );
        setIsSaved(saved);
      })
      .catch((err) => console.error("[GET favoritos]", err));
  }, [canShowSave, userId, id, defaultSaved]);

  // Navegação por contexto
  const handleClick = () => {
    if (deleting) return;

    let path = `/proposta/${id}`; // fallback
    switch (deducedContext) {
      case "student":
        path = `/proposta-estudante/${id}`;
        break;
      case "manager":
        path = `/gestor/proposta/${id}`;
        break;
      case "company":
        path = companyPathFn
          ? companyPathFn(id)
          : `/ver-proposta-company/${id}`;
        break;
      case "admin":
        path = companyPathFn ? companyPathFn(id) : `/proposta/${id}`;
        break;
      default:
        path = isGestor ? `/gestor/proposta/${id}` : `/proposta/${id}`;
    }
    navigate(path);
  };

  // Badge prazo
  let status = null;
  if (deadline) {
    const prazo = new Date(deadline);
    prazo.setHours(0, 0, 0, 0);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const d = Math.ceil((prazo - hoje) / (1000 * 60 * 60 * 24));
    if (d <= 0) status = { cls: "red", label: "Expirado" };
    else if (d <= 7) status = { cls: "yellow", label: "A terminar" };
    else status = { cls: "green", label: "Ativo" };
  }

  // Favoritos
  const toggleSave = async (e) => {
    e.stopPropagation();
    if (!userId) {
      alert("Inicie sessão para usar favoritos.");
      return;
    }
    if (!id || saving) return;

    const isAdding = !isSaved;
    const result = await Swal.fire({
      title: isAdding ? "Guardar nos favoritos?" : "Remover dos favoritos?",
      text: isAdding
        ? "Quer guardar esta proposta nos seus favoritos?"
        : "Tem a certeza que quer remover esta proposta dos seus favoritos?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: isAdding ? "Sim, quero" : "Sim, remover",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#3D5278",
      cancelButtonColor: "#9aa3b2",
      reverseButtons: true,
    });
    if (!result.isConfirmed) return;

    setSaving(true);
    try {
      if (isAdding) {
        await axios.post(`${API_FAVORITOS}/add`, { userId, propostaId: id });
        setIsSaved(true);
        onSavedChange?.(true);
        Swal.fire({
          icon: "success",
          title: "Guardado!",
          text: "Adicionada aos favoritos.",
          timer: 1400,
          showConfirmButton: false,
        });
      } else {
        await axios.delete(`${API_FAVORITOS}/remove`, {
          data: { userId, propostaId: id },
        });
        setIsSaved(false);
        onSavedChange?.(false);
        Swal.fire({
          icon: "success",
          title: "Removido",
          text: "Removida dos favoritos.",
          timer: 1200,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Ups...",
        text: "Não foi possível atualizar os favoritos.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Apagar (Admin ou Gestor) — com tratamento de erro + fallback Ocultar
  const canDelete =
    deducedContext === "admin" ||
    deducedContext === "manager" ||
    isAdmin ||
    isGestor;

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!id || deleting) return;

    const result = await Swal.fire({
      title: "Apagar proposta?",
      text: "Esta proposta deixará de existir na app. Ação irreversível.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, apagar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#9aa3b2",
      reverseButtons: true,
    });
    if (!result.isConfirmed) return;

    setDeleting(true);
    try {
      await axios.delete(`${API_PROPOSTAS}/${id}`);

      Swal.fire({
        icon: "success",
        title: "Apagada",
        timer: 1100,
        showConfirmButton: false,
      });
      onDeleted?.(id);
    } catch (err) {
      const status = err?.response?.status;
      const serverMsg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.response?.data?.detail ||
        err?.message ||
        "Erro desconhecido";

      console.error("[DELETE propostas]", {
        status,
        data: err?.response?.data,
        urlTried: `${API_PROPOSTAS}/${id}`,
      });

      let niceMsg = serverMsg;
      if (status === 403 || status === 401) {
        niceMsg = "Sem permissões para apagar esta proposta.";
      } else if (status === 404) {
        niceMsg = "Proposta não encontrada (pode já ter sido removida).";
      } else if (status === 409) {
        niceMsg =
          "Existem dependências (favoritos/candidaturas). O servidor bloqueou o apagar.";
      } else if (status >= 500 || !status) {
        niceMsg =
          "O servidor devolveu 500 (erro interno) ao tentar apagar.";
      }

      const alt = await Swal.fire({
        icon: "error",
        title: "Não foi possível apagar",
        html: `${niceMsg}<br/><br/>Queres <b>ocultar</b> esta proposta como alternativa?`,
        showCancelButton: true,
        confirmButtonText: "Ocultar",
        cancelButtonText: "Fechar",
        confirmButtonColor: "#3D5278",
      });

      if (alt.isConfirmed) {
        try {
          await axios.put(`${API_PROPOSTAS}/${id}/ocultar`);
          Swal.fire({
            icon: "success",
            title: "Proposta ocultada",
            timer: 1100,
            showConfirmButton: false,
          });
          onDeleted?.(id);
        } catch (e2) {
          console.error("[PUT ocultar]", e2?.response?.data || e2);
          Swal.fire({
            icon: "error",
            title: "Também não foi possível ocultar.",
          });
        }
      }
    } finally {
      setDeleting(false);
    }
  };

  const label = isSaved ? "Guardado" : "Guardar";
  const aria = isSaved ? "Remover dos favoritos" : "Guardar nos favoritos";

  return (
    <div
      className="card shadow-sm border-0 d-flex flex-column justify-content-between"
      style={{
        width: "19rem",
        borderRadius: "12px",
        overflow: "hidden",
        minHeight: "100%",
        position: "relative",
      }}
      onClick={handleClick}
      role="button"
      aria-busy={deleting}
    >
      <div className="card-media-wrapper">
        <img
          className="card-img-top"
          src={fullPhotoUrl}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/assets/img/imagem_proposta.png";
          }}
          alt="Imagem da Proposta"
          style={{
            height: "180px",
            objectFit: "cover",
            width: "100%",
            display: "block",
          }}
        />
        {status && (
          <div className={`status-badge ${status.cls}`}>
            <span className="dot" />
            {status.label}
          </div>
        )}

        {canDelete && (
          <div className="overlay-children">
            <button
              type="button"
              onClick={handleDelete}
              aria-label="Apagar proposta"
              title="Apagar proposta"
              disabled={deleting}
              className="btn-inline btn-delete"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="card-body flex-grow-1 d-flex flex-column">
        <div className="card-title-row">
          <h5 className="card-title mb-1">{title}</h5>

          <div className="right-actions">
            {children}
            {canShowSave && (
              <button
                type="button"
                className={`save-btn save-btn--textonly ${
                  isSaved ? "active" : ""
                }`}
                onClick={toggleSave}
                aria-pressed={isSaved}
                aria-label={aria}
                title={aria}
                disabled={saving}
              >
                <span className="save-label">{label}</span>
              </button>
            )}
          </div>
        </div>

        <p className="card-text text-muted">{description}</p>
      </div>

      <div className="btn-card-footer text-white text-center">
        Ver Proposta
      </div>
    </div>
  );
};

export default BootstrapCard;
