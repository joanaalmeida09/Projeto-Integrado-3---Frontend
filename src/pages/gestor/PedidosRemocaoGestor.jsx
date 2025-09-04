import React, { useEffect, useState } from "react";
import "./pedidosremocao_gestor.css";

import SidebarGestor from "./SidebarGestor";
import Navbar from "../../components/navbar";
import CardRemocaoGestor from "./CardRemocaoGestor";

import axios from "axios";
import Swal from "sweetalert2";

const API = "http://localhost:8000";

/* Constrói o URL da imagem:
   - se vier absoluto (http/https), usa como está;
   - se vier relativo (ex: "uploads/foto.jpg" ou "/uploads/foto.jpg"),
     prefixa com o host do backend.
*/
const buildAvatar = (raw) => {
  if (!raw) return "/assets/img/user_default.png";
  if (/^https?:\/\//i.test(raw)) return raw;
  const clean = String(raw).replace(/^\/+/, ""); // remove "/" iniciais
  return `${API}/${clean}`;
};

const getAvatarFromUser = (u) => {
  const raw =
    u?.imagem || u?.foto || u?.avatar || u?.foto_perfil || u?.photo || u?.profile_image || u?.img;
  return buildAvatar(raw);
};

const PedidosRemocaoGestor = () => {
  const [alunos, setAlunos] = useState([]);
  const [alunosCursos, setAlunosCursos] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [query, setQuery] = useState("");

  // cursos
  useEffect(() => {
    axios.get(`${API}/cursos`).then((r) => setCursos(r.data)).catch(console.error);
  }, []);
  // relação aluno_curso
  useEffect(() => {
    axios.get(`${API}/aluno_curso`).then((r) => setAlunosCursos(r.data)).catch(console.error);
  }, []);
  // alunos (roleid === 2)
  useEffect(() => {
    axios
      .get(`${API}/users`)
      .then((r) => setAlunos((r.data || []).filter((u) => Number(u.roleid) === 2)))
      .catch(console.error);
  }, []);

  const getCursoNome = (userId) => {
    const ac = alunosCursos.find((x) => x.user_id === userId);
    if (!ac) return "Sem curso";
    const c = cursos.find((k) => k.id_curso === ac.id_curso);
    return c?.nome_curso || "Curso não encontrado";
  };

  const removerConta = async (userId) => {
    const ok = await Swal.fire({
      title: "Tens a certeza?",
      text: "Isto remove definitivamente a conta.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Remover Conta",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#893131",
    });
    if (!ok.isConfirmed) return;

    try {
      await axios.delete(`${API}/users/${userId}`);
      setAlunos((prev) => prev.filter((a) => a.user_id !== userId));
      Swal.fire({ icon: "success", title: "Conta removida", timer: 1300, showConfirmButton: false });
    } catch (e) {
      console.error(e);
      Swal.fire({ icon: "error", title: "Falha ao remover" });
    }
  };

  const list = alunos.filter((a) =>
    (a.nome_user || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="gestor-wrapper" style={{ display: "flex", backgroundColor: "#F6F7F9" }}>
      <SidebarGestor activePage="pedidos-remocao" />
      <div className="gestor-page">
        <Navbar onSearch={setQuery} />

        <div className="gestor-main no-padding">
          <div className="grem-content">
            <h3 className="grem-title">Pedidos de Remoção</h3>

            {list.length === 0 ? (
              <div className="grem-empty">Sem pedidos.</div>
            ) : (
              <div className="grem-list">
                {list.map((u) => (
                  <CardRemocaoGestor
                    key={u.user_id}
                    nome={u.nome_user}
                    curso={getCursoNome(u.user_id)}
                    onRemover={() => removerConta(u.user_id)}
                    avatar={getAvatarFromUser(u)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PedidosRemocaoGestor;
