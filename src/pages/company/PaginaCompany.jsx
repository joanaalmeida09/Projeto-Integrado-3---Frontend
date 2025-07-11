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
  const [propostasDesativadas, setPropostasDesativadas] = useState([]);
  const [query, setQuery] = useState("");
  const [modoDesativar, setModoDesativar] = useState(false);
  const navigate = useNavigate();

  const userData = JSON.parse(localStorage.getItem("userData"));
  const empresaId = userData?.user_id;

  useEffect(() => {
    axios
      .get("http://localhost:8000/propostas")

      .then((res) => {
        const PropostasValidadas = res.data.filter(
          (p) => p.validada === true
        );
        setPropostas(PropostasValidadas);
      })
      .catch((err) => console.error("Erro ao buscar propostas:", err));

    if (empresaId) {
      axios
        .get(`http://localhost:8000/propostas-desativadas/empresa/${empresaId}`)
        .then((res) => {
          const ids = res.data.map((p) => p.id_proposta);
          setPropostasDesativadas(ids);
        })
        .catch((err) => console.error("Erro ao buscar desativadas:", err));
    }
  }, [empresaId]);

  const desativarProposta = async (id) => {
    const confirm = await Swal.fire({
      title: "Queres mesmo ocultar esta proposta?",
      showCancelButton: true,
      confirmButtonText: "Sim",
      cancelButtonText: "Cancelar",
      showClass: {
        popup: "animate__animated animate__fadeInUp animate__faster",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutDown animate__faster",
      },
    });

    if (confirm.isConfirmed) {
      try {
        await axios.post("http://localhost:8000/propostas-desativadas", {
          id_proposta: id,
          id_empresa: empresaId,
        });
        setPropostasDesativadas((prev) => [...prev, id]);
      } catch (error) {
        console.error("Erro ao desativar proposta:", error);
      }
    }
  };

  const propostasFiltradas = propostas
    .filter((p) => !propostasDesativadas.includes(p.id_proposta))
    .filter(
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
              className="admin-btn"
              onClick={() => setModoDesativar((prev) => !prev)}
            >
              <FiEyeOff color={modoDesativar ? "red" : "#3D5278"} />
              {modoDesativar ? "Cancelar" : "Desativar Propostas"}
            </button>
            <button
              className="admin-btn"
              onClick={() => navigate("/empresa/adicionar-proposta")}
            >
              + Adicionar Proposta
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
              <button
                className="btn-circulo-desativar"
                onClick={() => desativarProposta(proposta.id_proposta)}
                title="Desativar Proposta"
              >
                <FiEyeOff />
              </button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PaginaCompany;
