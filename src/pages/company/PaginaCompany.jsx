import React, { useEffect, useState } from "react";
import "./PaginaCompany.css";
import Card from "../../components/card";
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
  const userData = JSON.parse(localStorage.getItem("userData"));

  const fetchPropostas = async () => {
    try {
      const res = await axios.get("http://localhost:8000/propostas");
      const propostasAtivas = res.data.filter((p) => p.validada === true);
      setPropostas(propostasAtivas);
    } catch (err) {
      console.error("Erro ao buscar propostas:", err);
    }
  };

  useEffect(() => {
    fetchPropostas();
  }, []);

  const desativarProposta = async (id) => {
    const confirm = await Swal.fire({
      title: "Queres mesmo ocultar esta proposta?",
      showCancelButton: true,
      confirmButtonText: "Sim",
      cancelButtonText: "Cancelar",
      showClass: { popup: "animate__animated animate__fadeInUp animate__faster" },
      hideClass: { popup: "animate__animated animate__fadeOutDown animate__faster" }
    });

    if (confirm.isConfirmed) {
      try {
        await axios.put(`http://localhost:8000/propostas/${id}/ocultar`);
        Swal.fire("Proposta ocultada!", "", "success");
        fetchPropostas();
      } catch (error) {
        console.error("Erro ao ocultar proposta:", error);
      }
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
            <button className="admin-btn" onClick={() => setModoDesativar((prev) => !prev)}>
              <FiEyeOff color={modoDesativar ? "red" : "#3D5278"} />
              {modoDesativar ? "Cancelar" : "Desativar Propostas"}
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
              mostrarChildren={modoDesativar}
            >
              {modoDesativar && (
                <button
                  className="btn-circulo-desativar"
                  onClick={() => desativarProposta(proposta.id_proposta)}
                  title="Desativar Proposta"
                >
                  <FiEyeOff />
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
