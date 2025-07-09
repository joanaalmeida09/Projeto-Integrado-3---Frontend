import React, { useEffect, useState } from "react";
import axios from "axios";
import SidebarEstudante from "./SidebarEstudante";
import { useNavigate } from "react-router-dom";
import BootstrapCard from "../../components/card";
import Navbar from "../../components/navbar";

const Favoritos = () => {
  const [favoritos, setFavoritos] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData || userData.nome_role !== "Aluno/Ex-Aluno") {
      navigate("/login");
      return;
    }

    axios
      .get(`http://localhost:8000/favoritos/${userData.user_id}`)
      .then((res) => {
        const vistos = new Set();
        const unicos = res.data.filter((p) => {
          if (!vistos.has(p.id_proposta)) {
            vistos.add(p.id_proposta);
            return true;
          }
          return false;
        });

        setFavoritos(unicos);
      })
      .catch((err) => console.error("Erro ao buscar favoritos:", err));
  }, [navigate]);

  const removerFavorito = async (propostaId) => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    try {
      await axios.delete("http://localhost:8000/favoritos/remove", {
        data: {
          userId: userData.user_id,
          propostaId: propostaId,
        },
      });
      setFavoritos((prev) => prev.filter((p) => p.id_proposta !== propostaId));
    } catch (err) {
      console.error("Erro ao remover dos favoritos:", err);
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
                onView={() =>
                  navigate(`/proposta-estudante/${p.id_proposta}`)
                }
              >
                <button
                  className="star-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removerFavorito(p.id_proposta);
                  }}
                >
                  ★
                </button>
              </BootstrapCard>
            ))
          ) : (
            <p>Não tens propostas favoritas ainda.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Favoritos;
