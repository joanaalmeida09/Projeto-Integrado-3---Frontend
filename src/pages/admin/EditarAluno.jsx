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

    const [erros, setErros] = useState({
        nome: "",
        email: "",
        idade: "",
        contacto: "",
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userRes = await axios.get(`http://localhost:8000/users/${id}`);
                setNome(userRes.data.nome_user || "");
                setEmail(userRes.data.email || "");
                setIdade(userRes.data.Idade || "");
                setContacto(userRes.data.contacto || "");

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

    const validarNome = (valor) => {
        setNome(valor);
        const regex = /^[A-Za-zÀ-ÿ\s]+$/;
        setErros(prev => ({ ...prev, nome: regex.test(valor) ? "" : "Nome inválido (apenas letras e espaços)" }));
    };

    const validarEmail = (valor) => {
        setEmail(valor);
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setErros(prev => ({ ...prev, email: regex.test(valor) ? "" : "Email inválido" }));
    };

    const validarIdade = (valor) => {
        setIdade(valor);
        const num = parseInt(valor);
        setErros(prev => ({ ...prev, idade: num >= 0 && !isNaN(num) ? "" : "Idade inválida" }));
    };

    const validarContacto = (valor) => {
        setContacto(valor);
        const regex = /^[29]\d{8}$/;
        setErros(prev => ({
            ...prev,
            contacto: regex.test(valor) ? "" : "Contacto inválido (9 dígitos, começa por 2 ou 9)"
        }));
    };

    const handleUpdate = async () => {
        if (Object.values(erros).some(e => e !== "") || !nome || !email || !idade || !contacto || !curso) {
            Swal.fire("Erro", "Por favor, corrija os erros antes de submeter.", "error");
            return;
        }

        try {
            await axios.put(`http://localhost:8000/users/${id}`, {
                nome_user: nome,
                email,
                Idade: idade,
                contacto
            });

            await axios.put(`http://localhost:8000/aluno_curso/${id}/user`, {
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

                    <div className="form-linha">
                        <label><strong>Nome</strong></label>
                        <input className="space" type="text" value={nome} onChange={e => validarNome(e.target.value)} />
                        {erros.nome && <span className="erro">{erros.nome}</span>}
                    </div>

                    <div className="form-linha">
                        <label><strong>Email</strong></label>
                        <input className="space" type="email" value={email} onChange={e => validarEmail(e.target.value)} />
                        {erros.email && <span className="erro">{erros.email}</span>}
                    </div>

                    <div className="form-linha">
                        <label><strong>Idade</strong></label>
                        <input className="space" type="number" value={idade} onChange={e => validarIdade(e.target.value)} />
                        {erros.idade && <span className="erro">{erros.idade}</span>}
                    </div>

                    <div className="form-linha">
                        <label><strong>Contacto</strong></label>
                        <input className="space" type="tel" value={contacto} onChange={e => validarContacto(e.target.value)} />
                        {erros.contacto && <span className="erro">{erros.contacto}</span>}
                    </div>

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
