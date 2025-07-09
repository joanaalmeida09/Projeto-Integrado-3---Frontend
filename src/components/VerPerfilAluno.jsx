import React, { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./PerfilAluno.css";
import axios from "axios";
import Swal from "sweetalert2";

const PerfilAluno = ({ id, edit }) => {
  const navigate = useNavigate();

  const [nomeCompleto, setNomeCompleto] = useState("");
  const [idade, setIdade] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);
  const [cursoAntigo, setCursoAntigo] = useState("");

  useEffect(() => {
    const fetchAluno = async () => {
      console.log("Fetching aluno with ID:", id);
      console.log("typeof id:", typeof id, "id:", id);
      try {
        const response = await axios.get("http://localhost:8000/users");
        const numericId = Number(id);
        const aluno = response.data.find((user) => user.user_id === numericId);

        const response2 = await axios.get("http://localhost:8000/aluno_curso");
        const alunoCurso = response2.data.find((ac) => ac.user_id == numericId); // match the correct field name

        console.log("alunoCurso:", alunoCurso);

        if (aluno) {
          setNomeCompleto(aluno.nome_user);
          setIdade(aluno.Idade);
          setEmail(aluno.email);
          setContacto(aluno.contacto);
          setCurso(alunoCurso?.id_curso || "");
          setCursoAntigo(alunoCurso?.id_curso || "");
        } else {
          console.warn("Aluno não encontrado.");
        }
      } catch (error) {
        console.error("Erro ao buscar aluno:", error);
      }
    };

    if (id) {
      fetchAluno();
    }
  }, [id]);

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

  const EditarAluno = async () => {
    const alunoData = {
      nome_user: nomeCompleto,
      Idade: idade,
      email: email,
      contacto: contacto,
      curso: curso,
    };
  
    try {
      const response = await axios.put(
        "http://localhost:8000/users/" + id,
        alunoData
      );
      
      // Use the id from params since we're updating an existing user
      const userID = id; // or response.data.user_id if your API returns it
  
      // Only update course relationship if the course has changed
      if (curso !== cursoAntigo) {
        try {
          // Delete the old course relationship
           await axios.delete(`http://localhost:8000/aluno_curso/${userID}`);
          
          // Add the new course relationship
          await axios.post("http://localhost:8000/aluno_curso", {
            id_user: userID,
            ID_CURSO: curso,
          });
        } catch (courseError) {
          console.error("Error updating course relationship:", courseError);
          // You might want to handle this differently depending on your requirements
          throw new Error("Failed to update course relationship");
        }
      }
  
      Swal.fire({
        icon: "success",
        title: "Aluno Editado", // Fixed title
        text: "O aluno foi editado com sucesso!",
      });
  
      navigate("/gestao-utilizadores");
    } catch (error) {
      console.error("Erro ao editar aluno:", error); // Fixed log message
      Swal.fire({
        icon: "error",
        title: "Erro",
        text: "Não foi possível editar o aluno. Tente novamente.", // Fixed message
      });
    }
  };

  const handleVoltar = () => {
    navigate("/gestao-utilizadores");
  };

  return (
    <div className="perfil-container">
      <div className="perfil-wrapper">
        <div className="perfil-lado-esquerdo">
          <button className="voltar-button" onClick={handleVoltar}>
            <FiArrowLeft />
          </button>
          <img
            src="/default-avatar.png"
            alt="Profile Picture"
            className="foto-perfil"
          />
          <h2 className="nome">{nomeCompleto}</h2>
          <p className="funcao">Estudante</p>
        </div>

        <div className="perfil-lado-direito">
          <h2>Informação Pessoal</h2>
          <div className="form-linha">
            <label>
              <strong>Nome Completo</strong>
            </label>
            <span className="space" />
            <input
              type="text"
              placeholder="Escreva o nome completo..."
              value={nomeCompleto}
              onChange={(e) => setNomeCompleto(e.target.value)}
              disabled={!edit}
            />
          </div>
          <div className="form-linha">
            <label>
              <strong>Idade</strong>
            </label>
            <span className="space" />
            <input
              type="number"
              placeholder="Escreva a idade..."
              value={idade}
              onChange={(e) => setIdade(e.target.value)}
              disabled={!edit}
            />
          </div>
          <div className="form-linha">
            <label>
              <strong>Email</strong>
            </label>
            <span className="space" />
            <input
              type="email"
              placeholder="Escreva o email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!edit}
            />
          </div>
          <div className="form-linha">
            <label>
              <strong>Contacto</strong>
            </label>
            <span className="space" />
            <input
              type="tel"
              placeholder="Escreva o contacto..."
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
              disabled={!edit}
            />
          </div>
          <div className="form-linha">
            <label>
              <strong>Curso</strong>
            </label>
            <span className="space" />
            <select
              value={curso}
              onChange={(e) => setCurso(e.target.value)}
              disabled={!edit}
            >
              <option value="" disabled>
                Selecione um curso
              </option>
              {cursos.map((curso2) => (
                <option key={curso2.id_curso} value={curso2.id_curso}>
                  {curso2.nome_curso}
                </option>
              ))}
            </select>
          </div>

          <div className="botoes-form">
            <button onClick={handleVoltar}>Voltar</button>
            {edit && <button onClick={EditarAluno}>Editar Aluno</button>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfilAluno;
