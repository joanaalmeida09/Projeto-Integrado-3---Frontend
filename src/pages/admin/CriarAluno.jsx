import React, { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./CriarPerfilUtilizador.css";
import axios from 'axios';
import Swal from 'sweetalert2';
import Navbar from "../../components/navbar";

const PerfilAluno = () => {
  const navigate = useNavigate();

  const [nomeCompleto, setNomeCompleto] = useState("");
  const [idade, setIdade] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);
  const [errors, setErrors] = useState({
    nome: "",
    idade: "",
    email: "",
    contacto: "",
    curso: ""
  });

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
  }, []);

  const validarNome = (valor) => {
    const regex = /^[A-Za-zÀ-ÿ\s]+$/;
    if (!valor.trim()) return "O nome é obrigatório.";
    if (!regex.test(valor)) return "O nome deve conter apenas letras e espaços.";
    return "";
  };

  const validarIdade = (valor) => {
    if (!valor) return "A idade é obrigatória.";
    if (isNaN(valor) || parseInt(valor) <= 0) return "A idade deve ser um número válido.";
    return "";
  };

  const validarEmail = (valor) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!valor.trim()) return "O email é obrigatório.";
    if (!regex.test(valor)) return "Insira um email válido.";
    return "";
  };

  const validarContacto = (valor) => {
    const regex = /^(9|2)\d{8}$/;
    if (!valor.trim()) return "O contacto é obrigatório.";
    if (!regex.test(valor)) return "O contacto deve ter 9 dígitos e começar por 2 ou 9.";
    return "";
  };

  const validarCurso = (valor) => {
    if (!valor) return "Selecione um curso.";
    return "";
  };

  const AdicionarAluno = async () => {
    const nomeErr = validarNome(nomeCompleto);
    const idadeErr = validarIdade(idade);
    const emailErr = validarEmail(email);
    const contactoErr = validarContacto(contacto);
    const cursoErr = validarCurso(curso);

    const novosErros = {
      nome: nomeErr,
      idade: idadeErr,
      email: emailErr,
      contacto: contactoErr,
      curso: cursoErr,
    };

    setErrors(novosErros);

    const temErro = Object.values(novosErros).some((msg) => msg !== "");
    if (temErro) return;

    const alunoData = {
      nome_user: nomeCompleto,
      roleid: 2,
      Idade: idade,
      email: email,
      password_hash: "1234",
      contacto: contacto,
      curso: curso
    };

    try {
      const response = await axios.post('http://localhost:8000/users', alunoData);
      const userID = response.data.user_id;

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
    <>
      <Navbar showSearch={false} />
      <div className="perfil-container">
        <div className="perfil-wrapper">
          <div className="perfil-lado-esquerdo">
            <button className="voltar-button" onClick={handleVoltar}>
              <FiArrowLeft />
            </button>
            <img src="/default-avatar.png" alt="Profile Picture" className="foto-perfil" />
            <h2 className="nome" id="nome">{nomeCompleto}</h2>
            <p className="funcao">Estudante</p>
          </div>

          <div className="perfil-lado-direito">
            <h2>Informação Pessoal</h2>

            <div className="form-linha">
              <label><strong>Nome Completo</strong></label>
              <input
                type="text"
                placeholder="Escreva o nome completo..."
                value={nomeCompleto}
                className={errors.nome ? "erro" : ""}
                onChange={(e) => {
                  setNomeCompleto(e.target.value);
                  setErrors(prev => ({ ...prev, nome: validarNome(e.target.value) }));
                }}
              />
              {errors.nome && <span className="erro-msg">{errors.nome}</span>}
            </div>

            <div className="form-linha">
              <label><strong>Idade</strong></label>
              <input
                type="number"
                placeholder="Escreva a idade..."
                value={idade}
                className={errors.idade ? "erro" : ""}
                onChange={(e) => {
                  setIdade(e.target.value);
                  setErrors(prev => ({ ...prev, idade: validarIdade(e.target.value) }));
                }}
              />
              {errors.idade && <span className="erro-msg">{errors.idade}</span>}
            </div>

            <div className="form-linha">
              <label><strong>Email</strong></label>
              <input
                type="email"
                placeholder="Escreva o email..."
                value={email}
                className={errors.email ? "erro" : ""}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors(prev => ({ ...prev, email: validarEmail(e.target.value) }));
                }}
              />
              {errors.email && <span className="erro-msg">{errors.email}</span>}
            </div>

            <div className="form-linha">
              <label><strong>Contacto</strong></label>
              <input
                type="tel"
                placeholder="Escreva o contacto..."
                value={contacto}
                className={errors.contacto ? "erro" : ""}
                onChange={(e) => {
                  setContacto(e.target.value);
                  setErrors(prev => ({ ...prev, contacto: validarContacto(e.target.value) }));
                }}
              />
              {errors.contacto && <span className="erro-msg">{errors.contacto}</span>}
            </div>

            <div className="form-linha">
              <label><strong>Curso</strong></label>
              <select
                value={curso}
                className={errors.curso ? "erro" : ""}
                onChange={(e) => {
                  setCurso(e.target.value);
                  setErrors(prev => ({ ...prev, curso: validarCurso(e.target.value) }));
                }}
              >
                <option value="" disabled>Selecione um curso</option>
                {cursos.map((curso2) => (
                  <option key={curso2.id_curso} value={curso2.id_curso}>
                    {curso2.nome_curso}
                  </option>
                ))}
              </select>
              {errors.curso && <span className="erro-msg">{errors.curso}</span>}
            </div>

            <div className="botoes-form">
              <button onClick={handleVoltar}>Voltar</button>
              <button onClick={AdicionarAluno}>Adicionar Aluno</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PerfilAluno;
