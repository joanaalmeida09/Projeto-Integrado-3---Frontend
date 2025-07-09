import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiBell } from "react-icons/fi";
import BootstrapCard from "../../components/card";
import "./PaginaEstudante.css";
import SidebarEstudante from "./SidebarEstudante";
import axios from "axios";

const PaginaEstudante = () => {
    const [propostas, setPropostas] = useState([]);
    const [favoritosIds, setFavoritosIds] = useState([]);
    const navigate = useNavigate();

    // Proteção de acesso: só estudantes autenticados podem aceder
    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem("userData"));
        if (!userData || userData.nome_role !== "Aluno/Ex-Aluno") {
            navigate("/login");
        }
    }, [navigate]);

    // Buscar propostas e favoritos
    useEffect(() => {
        const fetchAll = async () => {
            try {
                const userData = JSON.parse(localStorage.getItem("userData"));
                const [resPropostas, resFavoritos] = await Promise.all([
                    axios.get("http://localhost:8000/propostas"),
                    axios.get(`http://localhost:8000/favoritos/${userData.user_id}`)
                ]);

                setPropostas(resPropostas.data);
                setFavoritosIds(resFavoritos.data.map((p) => p.id_proposta));
            } catch (error) {
                console.error("Erro ao buscar propostas ou favoritos:", error);
            }
        };
        fetchAll();
    }, []);

    // Alternar favorito
    const toggleFavorito = async (propostaId) => {
        const userData = JSON.parse(localStorage.getItem("userData"));
        if (!userData) return;

        try {
            if (favoritosIds.includes(propostaId)) {
                // Remover favorito
                await axios.delete("http://localhost:8000/favoritos/remove", {
                    data: { userId: userData.user_id, propostaId }
                });
                setFavoritosIds((prev) => prev.filter((id) => id !== propostaId));
            } else {
                // Adicionar favorito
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

    return (
        <div className="student-page">
            {/* Navbar */}
            <nav className="admin-navbar">
                <div className="admin-navbar-left">
                    <img
                        src="/assets/img/logo.png"
                        alt="FinderJob Logo"
                        className="admin-logo"
                    />
                    <div className="search-bar">
                        <FiSearch className="search-icon" />
                        <input type="text" placeholder="Procura algo..." />
                    </div>
                </div>
                <div className="admin-navbar-right">
                    <button className="icon-button">
                        <FiBell className="notification-icon" />
                    </button>
                    <img
                        src="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
                        alt="Utilizador"
                        className="avatar-img"
                    />
                </div>
            </nav>

            {/* Sidebar */}
            <SidebarEstudante activePage="propostas" />

            {/* Conteúdo principal */}
            <div className="main-content">
                <div className="topo-propostas">
                    <h3 className="titulo-propostas">Propostas Disponíveis</h3>
                </div>

                <div className="cards-container">
                    {propostas.map((p) => (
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
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PaginaEstudante;
