import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./gestaoutilizadores.css";
import { FiSearch, FiBell, FiPlus } from "react-icons/fi";
import axios from "axios";
import SidebarAdmin from "../../components/SidebarAdmin";
import AlunoCard from "../../components/AlunoCard";
import Navbar from "../../components/navbar";
import { useLocation } from "react-router-dom";

const GestaoUtilizadores = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get("tab");
    return tabParam === "empresas" || tabParam === "gestores" ? tabParam : "alunos";
  });
  const [utilizadores, setUtilizadores] = useState([]);
  const [AlunosCursos, setAlunosCursos] = useState([]);
  const [cursos, setCursos] = useState([]);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await axios.get("http://localhost:8000/cursos");
        setCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar cursos:", error);
      }
    };
    fetchCursos();
  }, []);

  useEffect(() => {
    const fetchAlunosCursos = async () => {
      try {
        const response = await axios.get("http://localhost:8000/aluno_curso");
        setAlunosCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar alunos e cursos:", error);
      }
    };
    fetchAlunosCursos();
  }, []);

  useEffect(() => {
    const fetchUtilizadores = async () => {
      try {
        const response = await axios.get("http://localhost:8000/users");
        setUtilizadores(response.data);
      } catch (error) {
        console.error("Erro ao buscar utilizadores:", error);
      }
    };

    fetchUtilizadores();
  }, []);

  const handleCreateAccount = () => {
    if (activeTab === "alunos") {
      navigate("/criar-aluno");
    } else if (activeTab === "empresas") {
      navigate("/criar-empresa");
    } else if (activeTab === "gestores") {
      navigate("/verGestor"); // se ainda usares isto
    }
  };


  // Function to get course name for a user
  const getCursoNome = (userId) => {
    const alunoCurso = AlunosCursos.find(ac => ac.user_id === userId);
    if (alunoCurso) {
      const curso = cursos.find(c => c.id_curso === alunoCurso.id_curso);
      return curso?.nome_curso || "Curso não encontrado";
    }
    return "Sem curso";
  };

  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar onSearch={setSearchTerm} />

      {/* Sidebar */}
      <SidebarAdmin activePage="gestao-utilizadores" />

      {/* Conteúdo principal */}
      <div className="main-content no-padding">
        <h3 className="titulo-utilizadores">Gestão de Utilizadores</h3>

        <div className="header-utilizadores">
          <div className="tabs-utilizadores-container">
            {[
              { id: "alunos", label: "Alunos/ Ex-Alunos" },
              { id: "empresas", label: "Empresas" },
              { id: "gestores", label: "Gestores de Departamentos" },
            ].map((tab) => (
              <div
                key={tab.id}
                className={`tab-utilizadores-item ${activeTab === tab.id ? "active" : ""
                  }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </div>
            ))}
            <div
              className="tab-utilizadores-indicator"
              style={{
                left: `${["alunos", "empresas", "gestores"].indexOf(activeTab) * 160
                  }px`,
              }}
            />
          </div>

          {/* Botão com texto dinâmico */}
          <button className="btn-criar-conta-utilizador" onClick={handleCreateAccount}>
            <FiPlus />
            {activeTab === "alunos" && " Criar Conta Aluno"}
            {activeTab === "empresas" && " Criar Conta Empresa"}
            {activeTab === "gestores" && " Criar Conta Gestor"}
          </button>
        </div>

        {/* Conteúdo dinâmico por aba */}
        <div className="conteudo-utilizadores">
          {activeTab === "alunos" && (
            <>
              {utilizadores
                .filter(user => user.roleid === 2)
                .filter(user =>
                  user.nome_user.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map(user => (
                  <AlunoCard
                    key={user.user_id}
                    nome={user.nome_user}
                    curso={getCursoNome(user.user_id)}
                    papel="Estudante"
                    imagem="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
                    onEditar={() => navigate(`/editarPerfilAluno/${user.user_id}`)}
                    onVisualizar={() => navigate(`/verPerfil/${user.user_id}`)}
                  />
                ))}
            </>
          )}

          {activeTab === "empresas" && (
            <>
              {utilizadores
                .filter(user => user.roleid === 1)
                .filter(user =>
                  user.nome_user.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map(user => (
                  <AlunoCard
                    key={user.user_id}
                    nome={user.nome_user}
                    curso="Empresa"
                    papel="Empresa"
                    imagem="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
                    onEditar={() => navigate(`/editarPerfilEmpresa/${user.user_id}`)}
                    onVisualizar={() => navigate(`/verPerfilEmpresa/${user.user_id}`)}
                  />
                ))}
            </>
          )}

          {activeTab === "gestores" && (
            <>
              {utilizadores
                .filter(user => user.roleid === 3)
                .filter(user =>
                  user.nome_user.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map(user => (
                  <AlunoCard
                    key={user.user_id}
                    nome={user.nome_user}
                    curso="Departamento"
                    papel="Gestor de Departamento"
                    imagem="https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg"
                    onEditar={() => console.log("Editar", user.user_id)}
                    onVisualizar={() => console.log("Visualizar", user.user_id)}
                  />
                ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default GestaoUtilizadores;