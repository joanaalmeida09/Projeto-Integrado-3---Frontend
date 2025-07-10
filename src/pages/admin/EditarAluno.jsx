import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiArrowLeft } from "react-icons/fi";
import Navbar from "../../components/navbar";
import Swal from "sweetalert2";
import "./CriarPerfilUtilizador.css";

const EditarAluno = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");
  const [contacto, setContacto] = useState("");
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await axios.get(`http://localhost:8000/users/${id}`);
        setNome(userRes.data.nome_user || "");
        setEmail(userRes.data.email || "");
        setIdade(userRes.data.Idade || "");
        setContacto(userRes.data.Contacto || "");

        const alunoCursoRes = await axios.get("http://localhost:8000/aluno_curso");
        const alunoCurso = alunoCursoRes.data.find(ac => ac.user_id === parseInt(id));
        if (alunoCurso) setCurso(alunoCurso.id_curso);

        const cursosRes = await axios.get("http://localhost:8000/cursos");
        setCursos(cursosRes.data);
      } catch (err) {
        console.error(err);
        Swal.fire("Erro", "Não foi possível carregar os dados.", "error");
      }
    };

    fetchData();
  }, [id]);

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:8000/users/${id}`, {
        nome_user: nome,
        email,
        Idade: idade,
        contacto
      });

      await axios.put(`http://localhost:8000/aluno_curso/${id}`, {
        id_curso: curso
      });

      Swal.fire("Sucesso", "Aluno atualizado com sucesso!", "success");
      navigate("/gestao-utilizadores");
    } catch (err) {
      console.error(err);
      Swal.fire("Erro", "Erro ao atualizar aluno.", "error");
    }
  };

  return (
    <div className="perfil-container">
      <Navbar showSearch={false} />

      <div className="perfil-wrapper">
        <div className="perfil-lado-esquerdo">
          <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores")}>
            <FiArrowLeft />
          </button>
          <img src="/default-avatar.png" alt="Foto Perfil" className="foto-perfil" />
          <h2 className="nome">{nome}</h2>
          <p className="funcao">Estudante</p>
        </div>

        <div className="perfil-lado-direito">
          <h2>Editar Aluno</h2>

          <div className="form-linha"><label><strong>Nome</strong></label><input className="space" type="text" value={nome} onChange={e => setNome(e.target.value)} /></div>
          <div className="form-linha"><label><strong>Email</strong></label><input className="space" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
          <div className="form-linha"><label><strong>Idade</strong></label><input className="space" type="number" value={idade} onChange={e => setIdade(e.target.value)} /></div>
          <div className="form-linha"><label><strong>Contacto</strong></label><input className="space" type="tel" value={contacto} onChange={e => setContacto(e.target.value)} /></div>
          <div className="form-linha">
            <label><strong>Curso</strong></label>
            <select value={curso} onChange={e => setCurso(e.target.value)}>
              <option value="">Selecione...</option>
              {cursos.map(c => (
                <option key={c.id_curso} value={c.id_curso}>{c.nome_curso}</option>
              ))}
            </select>
          </div>

          <div className="botoes-form">
            <button onClick={() => navigate("/gestao-utilizadores")}>Cancelar</button>
            <button onClick={handleUpdate}>Guardar Alterações</button>
          </div>
        </div>
      </div>
    </div>
  );
};



export default EditarAluno;
