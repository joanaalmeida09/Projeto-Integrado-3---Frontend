import React, { useEffect, useRef, useState } from "react";
import "./PaginaGestor.css";
import { FiEyeOff, FiPlus } from "react-icons/fi";

import SidebarGestor from "./SidebarGestor";
import Navbar from "../../components/navbar";
import BootstrapCard from "../../components/card";
import PropostasDashboard from "../../components/PropostasDashboard";
import SimpleCreateNotificationModal from "../../components/SimpleCreateNotificationModal";

import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const PaginaGestor = () => {
  const [propostas, setPropostas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modoOcultar, setModoOcultar] = useState(false);
  const [openNotifModal, setOpenNotifModal] = useState(false);

  const navigate = useNavigate();
  const guardRan = useRef(false);

  // guard Gestor
  useEffect(() => {
    if (guardRan.current) return;
    guardRan.current = true;

    const userData = JSON.parse(localStorage.getItem("userData") || "{}");
    const roleId = Number(userData?.roleid);
    const roleName = (userData?.nome_role || "").toLowerCase();
    if (!(roleId === 3 || roleName.includes("gestor"))) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/propostas");
      const ativas = Array.isArray(res.data) ? res.data.filter(p => p.validada === true) : [];
      setPropostas(ativas);
    } catch (err) {
      console.error("Erro ao buscar propostas:", err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const userId = userData?.user_id;

  // Ocultar com LOG + notificação (envia o use_user_id)
  const handleOcultar = async (id, titulo) => {
    const result = await Swal.fire({
      title: `Ocultar esta proposta?`,
      html: titulo ? `“<b>${titulo}</b>” deixará de ficar visível para os utilizadores.` : "Esta proposta deixará de ficar visível para os utilizadores.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, ocultar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#b91c1c",
      cancelButtonColor: "#9aa3b2",
      reverseButtons: true,
    });
    if (!result.isConfirmed) return;

    try {
      await axios.put(`http://localhost:8000/propostas/${id}/ocultar`, {
        use_user_id: userId, // <<<<<<<<<<<<<< IMPORTANTE
      });
      await fetchData();
      Swal.fire({ icon: "success", title: "Proposta ocultada", timer: 1200, showConfirmButton: false });
    } catch (err) {
      console.error("Erro ao ocultar proposta:", err);
      Swal.fire({ icon: "error", title: "Falha ao ocultar", text: "Tenta novamente em instantes." });
    }
  };

  const propostasFiltradas = propostas.filter(
    (p) =>
      p.titulo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.descricao?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="gestor-page">
      <Navbar onSearch={setSearchTerm} />
      <SidebarGestor activePage="gestor" />

      <div className="main-content">
        <div className="dashboard-flex">
          <PropostasDashboard />
        </div>

        <div className="header-propostas">
          <h3 className="titulo-propostas">Gestão de Propostas</h3>
          <div className="action-buttons">
            <button
              className="action-btn"
              onClick={() => setModoOcultar((prev) => !prev)}
              title="Ocultar propostas"
              style={modoOcultar ? { background: "#b91c1c", color: "#fff" } : undefined}
            >
              <FiEyeOff />
              Ocultar Propostas
            </button>
            <button className="action-btn" onClick={() => navigate("/gestor/adicionar-proposta")}>
              <FiPlus />
              Adicionar Proposta
            </button>
            <button className="action-btn" onClick={() => setOpenNotifModal(true)} title="Criar notificação">
              <FiPlus />
              Criar notificação
            </button>
          </div>
        </div>

        <div className="cards-container">
          {propostasFiltradas.map((p) => (
            <BootstrapCard
              key={p.id_proposta}
              id={p.id_proposta}
              title={p.titulo}
              description={p.descricao}
              photoUrl={p.photo_path}
              deadline={p.prazo_candidatura || p.deadline || p.prazo || p.data_limite || null}
              ativo={p.ativo}
              showSave={false}
              context="manager"
            >
              {modoOcultar && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOcultar(p.id_proposta, p.titulo);
                  }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "white",
                    padding: "6px 10px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "1rem",
                    backgroundColor: "#b91c1c",
                  }}
                  title="Ocultar Proposta"
                >
                  <FiEyeOff />
                </button>
              )}
            </BootstrapCard>
          ))}
        </div>
      </div>

      {openNotifModal && (
        <SimpleCreateNotificationModal
          open={openNotifModal}
          onClose={() => setOpenNotifModal(false)}
          onSent={(res) => {
            const msg = res.ok
              ? `Notificações enviadas: ${res.enviados}` + (res.falhas ? ` | falhas: ${res.falhas}` : "")
              : `Falhas ao enviar (${res.falhas}).`;
            alert(msg);
          }}
        />
      )}
    </div>
  );
};

export default PaginaGestor;
