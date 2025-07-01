import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";
import { useState } from "react";

const Login = () => {
  const [roles, setRoles] = useState([]);
  const [user, setUser] = useState("");
  const [passwd, setPasswd] = useState("");

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await axios.get("http://localhost:8000/roles");
        console.log(res.data);
        setRoles(res.data);
      } catch (error) {
        console.error("Erro ao buscar roles:", error);
      }
    };

    fetchRoles();
  }, []);

  async function login() {
    try {
      const res = await axios.post("http://localhost:8000/users/login", {
        email: user,
        password_hash: passwd,
      });

      console.log(res.data);

      if (res.data) {
        alert("Login successful!");
        const userData = {
          user_id: res.data.user_id,
          roleid: res.data.roleid,
          nome_user: res.data.nome_user,
        };
        localStorage.setItem("userData", JSON.stringify(userData));
        navigate("/admin");
      } else {
        alert("Login failed - no data received");
      }
    } catch (error) {
      console.error("Login error:", error);

      if (error.response) {
        alert(
          `Login failed: ${error.response.status} - ${
            error.response.data?.message || "Invalid credentials"
          }`
        );
      } else if (error.request) {
        alert("Network error - please check your connection");
      } else {
        alert("An unexpected error occurred");
      }
    }
  }

  const navigate = useNavigate();

  return (
    <div className="login-overlay">
      <div className="login-modal">
        <h5 className="text-center fw-bold mb-1">Iniciar Sessão</h5>
        <p className="text-center small mb-4 text-muted">
          Insira o seu Email e a Palavra-Passe para continuar
        </p>

        <div className="mb-3">
          <label className="form-label">Perfil</label>
          <select className="form-select">
            <option selected disabled>
              Escolher...
            </option>
            {roles.map((role, index) => (
              <option key={index} value={role.id}>
                {role.nome_role}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Utilizador</label>
          <input
            type="text"
            className="form-control input-gray"
            placeholder="Escreva algo..."
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control input-gray"
            placeholder="Escreva algo..."
            value={passwd}
            onChange={(e) => setPasswd(e.target.value)}
          />
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <button className="btn btn-link text-blue p-0">Repor Senha</button>
          <button className="btn btn-primary-custom px-4" onClick={login}>
            Entrar
          </button>
        </div>

        {/* <div className="text-center">
          <button className="btn btn-secondary" onClick={}>
            Voltar à Página Inicial
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default Login;
