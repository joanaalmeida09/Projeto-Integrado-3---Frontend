import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";

const Login = () => {
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [user, setUser] = useState("");
  const [passwd, setPasswd] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await axios.get("http://localhost:8000/roles");
        setRoles(res.data || []);
      } catch (error) {
        console.error("Erro ao buscar roles:", error);
      }
    };
    fetchRoles();
  }, []);

  async function login(e) {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8000/users/login", {
        email: user.trim().toLowerCase(),
        password_hash: passwd.trim(),
      });

      if (!res.data) {
        alert("Login falhou - nenhum dado recebido.");
        return;
      }

      const userRoleId = parseInt(res.data.roleid);
      const selectedRoleId = parseInt(selectedRole);

      // garantir que o perfil escolhido bate certo com o do utilizador
      if (userRoleId !== selectedRoleId) {
        alert("Perfil selecionado não corresponde ao do utilizador.");
        return;
      }

      const roleInfo = roles.find((r) => r.roleid === selectedRoleId);
      const roleName = (roleInfo?.nome_role || "").toLowerCase().trim();

      const userData = {
        user_id: res.data.user_id,
        roleid: userRoleId,
        nome_user: res.data.nome_user,
        nome_role: roleInfo?.nome_role, // guardar o nome legível
      };
      localStorage.setItem("userData", JSON.stringify(userData));

      // 🔁 REDIRECIONAMENTO CORRIGIDO (DB: Empresas = roleid 1)
      if (userRoleId === 4 || roleName.includes("admin")) {
        navigate("/admin", { replace: true });
      } else if (userRoleId === 2 || roleName.includes("aluno")) {
        navigate("/estudante", { replace: true });
      } else if (userRoleId === 1 || roleName.includes("empresa")) {
        navigate("/empresa", { replace: true }); // ✅ empresas é 1
      } else if (userRoleId === 3 || roleName.includes("gestor")) {
        navigate("/gestor", { replace: true });
      } else {
        alert("Redirecionamento ainda não implementado para este perfil.");
      }
    } catch (error) {
      console.error("Erro no login:", error);
      if (error.response) {
        alert(
          `Erro: ${error.response.status} - ${
            error.response.data?.message || "Credenciais inválidas"
          }`
        );
      } else {
        alert("Erro inesperado ao tentar iniciar sessão.");
      }
    }
  }

  return (
    <div className="login-overlay">
      <div className="login-modal">
        <h5 className="text-center fw-bold mb-1">Iniciar Sessão</h5>
        <p className="text-center small mb-4 text-muted">
          Insira o seu Email e a Palavra-Passe para continuar
        </p>

        <form onSubmit={login}>
          {/* Dropdown de perfil */}
          <div className="mb-3">
            <label className="form-label">Perfil</label>
            <select
              className="form-select"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              required
            >
              <option value="" disabled>
                Escolher...
              </option>
              {roles.map((role) => (
                <option key={role.roleid} value={role.roleid}>
                  {role.nome_role}
                </option>
              ))}
            </select>
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control input-gray"
              placeholder="Escreva o seu email..."
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control input-gray"
              placeholder="Escreva a sua palavra-passe..."
              value={passwd}
              onChange={(e) => setPasswd(e.target.value)}
              required
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <button type="button" className="btn btn-link text-blue p-0">
              Repor Senha
            </button>
            <button type="submit" className="btn btn-primary-custom px-4">
              Entrar
            </button>
          </div>
        </form>

        {/* Botão voltar à página inicial */}
        <div className="mt-4 text-center">
          <button
            className="btn btn-voltar-custom"
            onClick={() => navigate("/")}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Voltar à Página Inicial
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
