import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BootstrapCard from "../../components/card";
import "./PaginaEstudante.css";
import SidebarEstudante from "./SidebarEstudante";
import axios from "axios";
import Navbar from "../../components/navbar";

const PaginaEstudante = () => {
    const [propostas, setPropostas] = useState([]);
    const [favoritosIds, setFavoritosIds] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem("userData"));
        if (!userData || userData.nome_role !== "Aluno/Ex-Aluno") {
            navigate("/login");
        }
    }, [navigate]);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const userData = JSON.parse(localStorage.getItem("userData"));
                const [resPropostas, resFavoritos] = await Promise.all([
                    axios.get("http://localhost:8000/propostas"),
                    axios.get(`http://localhost:8000/favoritos/${userData.user_id}`)
                ]);

                const propostasValidas = resPropostas.data.filter(p => p.validada);
                setPropostas(propostasValidas);
                console.log("Propostas:", resPropostas.data);
                setFavoritosIds(resFavoritos.data.map((p) => p.id_proposta));
            } catch (error) {
                console.error("Erro ao buscar propostas ou favoritos:", error);
            }
        };
        fetchAll();
    }, []);

    const toggleFavorito = async (propostaId) => {
        const userData = JSON.parse(localStorage.getItem("userData"));
        if (!userData) return;

        try {
            if (favoritosIds.includes(propostaId)) {
                await axios.delete("http://localhost:8000/favoritos/remove", {
                    data: { userId: userData.user_id, propostaId }
                });
                setFavoritosIds((prev) => prev.filter((id) => id !== propostaId));
            } else {
                await axios.post("http://localhost:8000/favoritos/add", {
                    userId: userData.user_id,
                    propostaId
                });
                setFavoritosIds((prev) => [...prev, propostaId]);
            }
        } catch (error) {
            console.error("Erro ao alternar favorito:", error);
        }
    };

    const propostasFiltradas = propostas.filter((p) =>
    p.titulo?.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
    p.descricao?.toLowerCase().includes(searchTerm.trim().toLowerCase())
);
    return (
        <div className="student-page">
            <Navbar onSearch={setSearchTerm} />

            <SidebarEstudante activePage="propostas" />

            <div className="main-content">
                <div className="topo-propostas">
                    <h3 className="titulo-propostas">Propostas Disponíveis</h3>
                </div>

                <div className="cards-container">
                    {propostasFiltradas.length > 0 ? (
                        propostasFiltradas.map((p) => (
                            <BootstrapCard
                                key={p.id_proposta}
                                id={p.id_proposta}
                                photoUrl={p.photo_path}
                                title={p.titulo}
                                description={p.descricao}
                            >
                                <button
                                    className="star-button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleFavorito(p.id_proposta);
                                    }}
                                >
                                    {favoritosIds.includes(p.id_proposta) ? "★" : "☆"}
                                </button>
                            </BootstrapCard>
                        ))
                    ) : (
                        <p style={{ marginTop: '1rem', color: '#888' }}>
                            Nenhuma proposta encontrada para a pesquisa atual.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PaginaEstudante;
