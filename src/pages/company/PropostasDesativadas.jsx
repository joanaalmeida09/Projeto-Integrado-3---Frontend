import React, { useEffect, useState } from "react";
import Navbar from "../../components/navbar";
import SidebarCompany from "./SidebarCompany";
import "./paginaCompany.css";
import Card from "../../components/card";
import axios from "axios";
import { FiEye } from "react-icons/fi";
import Swal from "sweetalert2";
import 'animate.css';

function PropostasDesativadas() {
    const [propostas, setPropostas] = useState([]);
    const [pesquisa, setPesquisa] = useState("");
    const userData = JSON.parse(localStorage.getItem("userData"));
    const empresaId = userData?.user_id;

    useEffect(() => {
        if (!empresaId) return;

        const fetchPropostas = async () => {
            try {
                const [resTodas, resDesativadas] = await Promise.all([
                    axios.get("http://localhost:8000/propostas"),
                    axios.get(`http://localhost:8000/propostas-desativadas/empresa/${empresaId}`),
                ]);

                const idsDesativadas = resDesativadas.data.map((p) => p.id_proposta);
                const propostasFiltradas = resTodas.data.filter((p) =>
                    idsDesativadas.includes(p.id_proposta)
                );
                setPropostas(propostasFiltradas);
            } catch (err) {
                console.error("Erro ao buscar propostas desativadas:", err);
            }
        };

        fetchPropostas();
    }, [empresaId]);

    const reativarProposta = async (id) => {
        const confirmacao = await Swal.fire({
            title: "Queres mesmo reativar esta proposta?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sim, reativar",
            cancelButtonText: "Cancelar",
            showClass: {
                popup: `
                    animate__animated
                    animate__fadeInUp
                    animate__faster
                `
            },
            hideClass: {
                popup: `
                    animate__animated
                    animate__fadeOutDown
                    animate__faster
                `
            }
        });

        if (confirmacao.isConfirmed) {
            try {
                await axios.delete(`http://localhost:8000/propostas-desativadas/${id}`);
                setPropostas((prev) => prev.filter((p) => p.id_proposta !== id));

                Swal.fire({
                    title: "Proposta reativada!",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                    showClass: {
                        popup: "animate__animated animate__fadeInDown animate__faster"
                    },
                    hideClass: {
                        popup: "animate__animated animate__fadeOutUp animate__faster"
                    }
                });
            } catch (err) {
                console.error("Erro ao reativar proposta:", err);
                Swal.fire("Erro", "Não foi possível reativar a proposta.", "error");
            }
        }
    };

    const propostasFiltradas = propostas.filter((p) =>
        p.titulo?.toLowerCase().includes(pesquisa.toLowerCase())
    );

    return (
        <div className="pagina-company-conteudo">
            <Navbar onSearch={setPesquisa} />
            <SidebarCompany />

            <div className="pagina-company-main">
                <div className="topo-company">
                    <h2 className="titulo-company">Propostas Desativadas</h2>
                </div>

                <div className="cards-company">
                    {propostasFiltradas.length > 0 ? (
                        propostasFiltradas.map((p) => (
                            <Card
                                key={p.id_proposta}
                                id={p.id_proposta}
                                photoUrl={p.photo_path}
                                title={p.titulo}
                                description={p.descricao}
                                mostrarChildren={true} // garante que o botão aparece
                            >
                                <button
                                    onClick={() => reativarProposta(p.id_proposta)}
                                    title="Reativar Proposta"
                                    style={{
                                        backgroundColor: "#334878",
                                        border: "none",
                                        borderRadius: "6px",
                                        padding: "8px 10px",
                                        color: "white",
                                        position: "absolute",
                                        top: "10px",
                                        right: "10px",
                                        cursor: "pointer",
                                    }}
                                >
                                    <FiEye size={20} />
                                </button>
                            </Card>
                        ))
                    ) : (
                        <p className="texto-sem-propostas">Não há propostas desativadas.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default PropostasDesativadas;
