import React, { useEffect, useState } from "react";
import axios from "axios";
import SidebarEstudante from "./SidebarEstudante";
import { useNavigate } from "react-router-dom";
import BootstrapCard from "../../components/card";
import Navbar from "../../components/navbar";
import Swal from 'sweetalert2';

const Favoritos = () => {
  const [favoritos, setFavoritos] = useState([]);
  const [favoritosIds, setFavoritosIds] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData || userData.nome_role !== "Aluno/Ex-Aluno") {
      navigate("/login");
      return;
    }

    const fetchFavoritos = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/favoritos/${userData.user_id}`);
        const vistos = new Set();
        const unicos = res.data.filter((p) => {
          if (!vistos.has(p.id_proposta)) {
            vistos.add(p.id_proposta);
            return true;
          }
          return false;
        });

        setFavoritos(unicos);
        setFavoritosIds(unicos.map((p) => p.id_proposta));
      } catch (err) {
        console.error("Erro ao buscar favoritos:", err);
      }
    };

    fetchFavoritos();
  }, [navigate]);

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
      denyButtonText: "Cancelar",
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
            data: {
              userId: userData.user_id,
              propostaId: propostaId,
            },
          });
          setFavoritos((prev) => prev.filter((p) => p.id_proposta !== propostaId));
          setFavoritosIds((prev) => prev.filter((id) => id !== propostaId));
          Swal.fire("Removida dos favoritos!", "", "success");
        } else {
          await axios.post("http://localhost:8000/favoritos/add", {
            userId: userData.user_id,
            propostaId,
          });
          setFavoritosIds((prev) => [...prev, propostaId]);
          Swal.fire("Adicionada aos favoritos!", "", "success");
        }
      } catch (err) {
        console.error("Erro ao alternar favorito:", err);
        Swal.fire("Erro!", "Não foi possível alterar o favorito.", "error");
      }
    }
  };

  const favoritosFiltrados = favoritos.filter((p) =>
    p.titulo.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div className="student-page">
      <Navbar onSearch={(valor) => setPesquisa(valor)} />
      <SidebarEstudante activePage="favoritos" />
      <div className="main-content">
        <h3 className="titulo-propostas">Favoritos</h3>
        <div className="cards-container">
          {favoritosFiltrados.length > 0 ? (
            favoritosFiltrados.map((p) => (
              <BootstrapCard
                key={p.id_proposta}
                id={p.id_proposta}
                photoUrl={p.photo_path}
                title={p.titulo}
                description={p.descricao}
                onView={() => navigate(`/proposta-estudante/${p.id_proposta}`)}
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
              Não tens propostas favoritas ainda.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Favoritos;
