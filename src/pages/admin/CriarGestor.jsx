import React, { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./CriarPerfilUtilizador.css";
import Navbar from "../../components/navbar";

const CriarGestor = () => {
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [contacto, setContacto] = useState("");
    const [errors, setErrors] = useState({ nome: "", email: "", contacto: "" });

    const validarNome = (valor) => {
        const regex = /^[A-Za-zÀ-ÿ\s]+$/;
        if (!valor.trim()) return "O nome é obrigatório.";
        if (!regex.test(valor)) return "O nome deve conter apenas letras e espaços.";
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

    const handleCriarGestor = async () => {
        const nomeErr = validarNome(nome);
        const emailErr = validarEmail(email);
        const contactoErr = validarContacto(contacto);

        const novosErros = { nome: nomeErr, email: emailErr, contacto: contactoErr };
        setErrors(novosErros);

        const temErro = Object.values(novosErros).some((msg) => msg !== "");
        if (temErro) return;

        try {
            const nomeSemEspacos = nome.replace(/\s+/g, "");
            const numerosAleatorios = Math.floor(1000 + Math.random() * 9000);
            const passwordGerada = nomeSemEspacos + numerosAleatorios;

            await axios.post("http://localhost:8000/users", {
                nome_user: nome,
                email,
                contacto,
                password_hash: passwordGerada,
                roleid: 3,
            });

            Swal.fire({
                icon: "success",
                title: "Gestor criado com sucesso!",
            });

            navigate("/gestao-utilizadores?tab=gestores");
        } catch (error) {
            console.error("Erro ao criar gestor:", error);
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "Não foi possível criar o gestor.",
            });
        }
    };

    return (
        <div className="perfil-container">
            <Navbar />

            <div className="perfil-wrapper">
                <div className="perfil-lado-esquerdo">
                    <button className="voltar-button" onClick={() => navigate("/gestao-utilizadores?tab=gestores")}>
                        <FiArrowLeft />
                    </button>
                    <img src="/default-avatar.png" alt="Profile" className="foto-perfil" />
                    <h2 className="nome">{nome}</h2>
                    <p className="funcao">Gestor</p>
                </div>

                <div className="perfil-lado-direito">
                    <h2>Informação do Gestor</h2>

                    <div className="form-linha">
                        <label><strong>Nome</strong></label>
                        <input
                            type="text"
                            value={nome}
                            className={errors.nome ? "erro" : ""}
                            onChange={(e) => {
                                setNome(e.target.value);
                                setErrors(prev => ({ ...prev, nome: validarNome(e.target.value) }));
                            }}
                            placeholder="Escreva o nome do gestor..."
                        />
                        {errors.nome && <span className="erro-msg">{errors.nome}</span>}
                    </div>

                    <div className="form-linha">
                        <label><strong>Email</strong></label>
                        <input
                            type="email"
                            value={email}
                            className={errors.email ? "erro" : ""}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setErrors(prev => ({ ...prev, email: validarEmail(e.target.value) }));
                            }}
                            placeholder="Escreva o email..."
                        />
                        {errors.email && <span className="erro-msg">{errors.email}</span>}
                    </div>

                    <div className="form-linha">
                        <label><strong>Contacto</strong></label>
                        <input
                            type="tel"
                            value={contacto}
                            className={errors.contacto ? "erro" : ""}
                            onChange={(e) => {
                                setContacto(e.target.value);
                                setErrors(prev => ({ ...prev, contacto: validarContacto(e.target.value) }));
                            }}
                            placeholder="Escreva o contacto..."
                        />
                        {errors.contacto && <span className="erro-msg">{errors.contacto}</span>}
                    </div>

                    <div className="botoes-form">
                        <button onClick={() => navigate("/gestao-utilizadores?tab=gestores")}>Voltar</button>
                        <button onClick={handleCriarGestor}>Adicionar Gestor</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CriarGestor;
