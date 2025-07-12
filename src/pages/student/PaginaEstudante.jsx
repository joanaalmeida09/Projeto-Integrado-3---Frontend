import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BootstrapCard from "../../components/card";
import "./PaginaEstudante.css";
import SidebarEstudante from "./SidebarEstudante";
import axios from "axios";
import Navbar from "../../components/navbar";
import Swal from "sweetalert2";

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

    const isFavorito = favoritosIds.includes(propostaId);

    const resultado = await Swal.fire({
      title: isFavorito
        ? "Deseja remover esta proposta dos favoritos?"
        : "Deseja adicionar esta proposta aos favoritos?",
      showDenyButton: true,
      confirmButtonText: isFavorito ? "Remover" : "Adicionar",
      denyButtonText: `Cancelar`,
      customClass: {
        confirmButton: 'btn-swal-confirm',
        denyButton: 'btn-swal-deny'
      },
      buttonsStyling: false
    });

    if (resultado.isConfirmed) {
      try {
        if (isFavorito) {
          await axios.delete("http://localhost:8000/favoritos/remove", {
            data: { userId: userData.user_id, propostaId }
          });
          setFavoritosIds((prev) => prev.filter((id) => id !== propostaId));
          Swal.fire("Removida dos favoritos!", "", "success");
        } else {
          await axios.post("http://localhost:8000/favoritos/add", {
            userId: userData.user_id,
            propostaId
          });
          setFavoritosIds((prev) => [...prev, propostaId]);
          Swal.fire("Adicionada aos favoritos!", "", "success");
        }
      } catch (error) {
        console.error("Erro ao alternar favorito:", error);
        Swal.fire("Erro!", "Não foi possível alterar o favorito.", "error");
      }
    }
  };

  const propostasFiltradas = propostas.filter((p) =>
    p.titulo?.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
    p.descricao?.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="student-page">
      <Navbar onSearch={setSearchTerm} showPerfilLink={true} />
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
                <div
                  className="circle-favorito"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorito(p.id_proposta);
                  }}
                >
                  {favoritosIds.includes(p.id_proposta) ? "★" : "☆"}
                </div>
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
