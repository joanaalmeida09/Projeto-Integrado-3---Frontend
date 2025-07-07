import React, { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./PerfilAluno.css";
import axios from 'axios';
import Swal from 'sweetalert2';

const PerfilAluno = () => {
  const navigate = useNavigate();

  // State for form fields
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [idade, setIdade] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);


  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await axios.get('http://localhost:8000/cursos');
        setCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar cursos:", error);
      }
    };
    fetchCursos();
  }
  , []);

  const AdicionarAluno = async () => {
    const alunoData = {
      nome_user: nomeCompleto,
      roleid: 2, // Assuming 2 is the role ID for students
      Idade: idade,
      email: email,
      password_hash: "1234",
      contacto: contacto,
      curso: curso
    };
  
    try {
      const response = await axios.post('http://localhost:8000/users', alunoData);
      const userID = response.data.user_id;
  
      // ✅ Fixed the URL (removed stray closing brace)
      await axios.post('http://localhost:8000/aluno_curso', {
        ID_CURSO: curso,
        id_user: userID
      });
  
      Swal.fire({
        icon: 'success',
        title: 'Aluno Adicionado',
        text: 'O aluno foi adicionado com sucesso!',
      });
  
      navigate("/gestao-utilizadores");
  
    } catch (error) {
      console.error("Erro ao adicionar aluno:", error);
      Swal.fire({
        icon: 'error',
        title: 'Erro',
        text: 'Não foi possível adicionar o aluno. Tente novamente.',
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
            src="/default-avatar.png" // substitui por teu path real se necessário
            alt="Profile Picture"
            className="foto-perfil"
          />
          <h2 className="nome" id="nome">{nomeCompleto}</h2>
          <p className="funcao">Estudante</p>
        </div>

        <div className="perfil-lado-direito">
          <h2>Informação Pessoal</h2>
          <div className="form-linha">
            <label><strong>Nome Completo</strong></label>
            <span className="space"/>
            <input 
              type="text" 
              placeholder="Escreva o nome completo..." 
              value={nomeCompleto} 
              onChange={(e) => setNomeCompleto(e.target.value)} 
            />
          </div>
          <div className="form-linha">
            <label><strong>Idade</strong></label>
            <span className="space"/>
            <input 
              type="number" 
              placeholder="Escreva a idade..." 
              value={idade} 
              onChange={(e) => setIdade(e.target.value)} 
            />
          </div>
          <div className="form-linha">
            <label><strong>Email</strong></label>
            <span className="space"/>
            <input 
              type="email" 
              placeholder="Escreva o email..." 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="form-linha">
            <label><strong>Contacto</strong></label>
            <span className="space"/>
            <input 
              type="tel" 
              placeholder="Escreva o contacto..." 
              value={contacto} 
              onChange={(e) => setContacto(e.target.value)} 
            />
          </div>
          <div className="form-linha">
            <label><strong>Curso</strong></label>
            <span className="space"/>
            <select 
              value={curso} 
              onChange={(e) => setCurso(e.target.value)}
            >
              <option value="" selected disabled>Selecione um curso</option>
              {cursos.map((curso2) => (
                <option key={curso2.id_curso} value={curso2.id_curso}>
                  {curso2.nome_curso}
                </option>
              ))}
            </select>
          </div>

          
          <div className="botoes-form">
            <button onClick={handleVoltar}>Voltar</button>
            <button onClick={AdicionarAluno} >Adicionar Aluno</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfilAluno;