import React, { useEffect, useState, useRef } from "react";
import "./PaginaCompany.css";
import Card from "../../components/card"; // BootstrapCard
import Navbar from "../../components/navbar";
import SidebarCompany from "./SidebarCompany";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiEyeOff } from "react-icons/fi";
import Swal from "sweetalert2";
import "animate.css";

function PaginaCompany() {
  const [propostas, setPropostas] = useState([]);
  const [query, setQuery] = useState("");
  const [modoDesativar, setModoDesativar] = useState(false);
  const navigate = useNavigate();
  const guardRan = useRef(false); // evita duplo disparo em dev/StrictMode

  // ✅ Guard: aceita roleid=1 OU nome da role que contenha "empresa"
  useEffect(() => {
    if (guardRan.current) return;
    guardRan.current = true;

    const userData = JSON.parse(localStorage.getItem("userData"));
    const roleId   = Number(userData?.roleid);
    const roleName = (userData?.nome_role || "").toLowerCase();

    const isEmpresa = roleId === 1 || roleName.includes("empresa");
    if (!isEmpresa) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const fetchPropostas = async () => {
    try {
      const res = await axios.get("http://localhost:8000/propostas");
      const propostasAtivas = (res.data || []).filter((p) => p.validada === true);
      setPropostas(propostasAtivas);
    } catch (err) {
      console.error("Erro ao buscar propostas:", err);
    }
  };

  useEffect(() => {
    fetchPropostas();
  }, []);

  const ocultarProposta = async (id) => {
    const confirm = await Swal.fire({
      title: "Ocultar esta proposta?",
      text: "Ela deixará de aparecer na listagem principal.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, ocultar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#B91C1C",
      cancelButtonColor: "#9aa3b2",
      showClass: { popup: "animate__animated animate__fadeInUp animate__faster" },
      hideClass: { popup: "animate__animated animate__fadeOutDown animate__faster" },
    });
    if (!confirm.isConfirmed) return;

    try {
      await axios.put(`http://localhost:8000/propostas/${id}/ocultar`);
      await Swal.fire({ icon: "success", title: "Proposta ocultada!", timer: 1200, showConfirmButton: false });
      await fetchPropostas();
    } catch (error) {
      console.error("Erro ao ocultar proposta:", error);
      Swal.fire({ icon: "error", title: "Não foi possível ocultar a proposta." });
    }
  };

  const propostasFiltradas = propostas.filter(
    (p) =>
      p.titulo?.toLowerCase().includes(query.toLowerCase()) ||
      p.descricao?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pagina-company-conteudo">
      <Navbar onSearch={setQuery} />
      <SidebarCompany />

      <div className="pagina-company-main">
        <div className="topo-company">
          <h2 className="titulo-company">Propostas</h2>
          <div className="botoes-company-topo">
            <button
              className={`admin-btn ${modoDesativar ? "danger" : ""}`}
              onClick={() => setModoDesativar((prev) => !prev)}
              title={modoDesativar ? "Cancelar" : "Ocultar propostas"}
            >
              <FiEyeOff />
              {modoDesativar ? "Cancelar" : "Ocultar"}
            </button>
            <button className="admin-btn" onClick={() => navigate("/empresa/adicionar-proposta")}>
              + Submeter Proposta
            </button>
          </div>
        </div>

        <div className="cards-company">
          {propostasFiltradas.map((proposta) => (
            <Card
              key={proposta.id_proposta}
              id={proposta.id_proposta}
              photoUrl={proposta.photo_path}
              title={proposta.titulo}
              description={proposta.descricao}
              deadline={proposta.prazo_candidatura}
              context="company"
              showSave={false} // nunca mostrar Guardar no perfil empresa
              companyPathFn={(id) => `/ver-proposta-company/${id}`} // rota própria da empresa
            >
              {modoDesativar && (
                <button
                  className="btn-ocultar-inline"
                  onClick={(e) => {
                    e.stopPropagation();
                    ocultarProposta(proposta.id_proposta);
                  }}
                  title="Ocultar esta proposta"
                >
                  <FiEyeOff />
                  Ocultar
                </button>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PaginaCompany;
