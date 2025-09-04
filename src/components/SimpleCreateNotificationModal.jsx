import React, { useEffect, useState } from "react";
import "./SimpleCreateNotificationModal.css";
import axios from "axios";
import { createNotification } from "./notificationsService";

const API_URL = (import.meta?.env?.VITE_API_URL) || "http://localhost:8000";

/* ---------- helpers ---------- */

// cursos -> [{ id, name }]
function normalizeCourses(raw) {
  const arr = Array.isArray(raw)
    ? raw
    : (raw?.cursos || raw?.data || raw?.results || raw?.rows || []);
  return arr
    .map((c) => {
      if (c == null) return null;
      if (typeof c === "string") return { id: null, name: c.trim() };
      const id =
        c.id_curso ?? c.ID_CURSO ?? c.idCurso ?? c.curso_id ?? c.id ?? c.ID ?? null;
      const name =
        c.nome_curso ??
        c.nomeCurso ??
        c.nome ??
        c.NOME ??
        c.designacao ??
        c.curso ??
        c.titulo ??
        c.name ??
        null;
      if (!name) return null;
      return { id: id ?? null, name: String(name).trim() };
    })
    .filter(Boolean);
}

// users -> [{ user_id, roleid, nome, curso? }]
function normalizeUsers(raw) {
  const arr = Array.isArray(raw) ? raw : (raw?.users || raw?.data || []);
  return (arr || [])
    .map((u) => ({
      user_id: Number(u.user_id ?? u.id ?? u.ID ?? u.id_user),
      roleid: Number(
        u.roleid ?? u.role_id ?? u.roleId ?? u.ROLEID ?? u.ROLE_ID
      ),
      nome:
        u.nome_user ??
        u.nome ??
        u.name ??
        [u.first_name, u.last_name].filter(Boolean).join(" ").trim(),
      curso: u.curso || u.CURSO || u.course || "", // pode vir vazio
    }))
    .filter((x) => x.user_id);
}

// extrai user_ids de respostas variadas
function pickUserIds(raw) {
  const arr = Array.isArray(raw)
    ? raw
    : (raw?.alunos || raw?.users || raw?.data || raw?.results || raw?.rows || []);
  const ids = [];
  for (const x of arr || []) {
    if (x == null) continue;
    if (typeof x === "number") { ids.push(x); continue; }
    const uid = x.user_id ?? x.USER_ID ?? x.id_user ?? x.idUser ?? x.id ?? x.ID;
    if (uid != null) ids.push(Number(uid));
  }
  return Array.from(new Set(ids));
}

// varredura a endpoints filtrados
async function getUserIdsForCourse(courseId) {
  const urls = [
    `${API_URL}/aluno_cursos?curso_id=${courseId}`,
    `${API_URL}/aluno_cursos?cursoId=${courseId}`,
    `${API_URL}/cursos/${courseId}/alunos`,
    `${API_URL}/cursos/${courseId}/users`,
    `${API_URL}/alunos?cursoId=${courseId}`,
    `${API_URL}/users?role=2&cursoId=${courseId}`,
  ];
  for (const url of urls) {
    try {
      const { data } = await axios.get(url);
      const ids = pickUserIds(data);
      if (ids.length) return ids;
    } catch {
      /* tenta o próximo */
    }
  }
  return [];
}

// NOVO: se não houver endpoint filtrado, tenta buscar a LISTA e filtra aqui
async function getUserIdsFromFullMapping(courseId) {
  const listUrls = [
    `${API_URL}/aluno_cursos`,
    `${API_URL}/alunos_cursos`,
    `${API_URL}/users_cursos`,
    `${API_URL}/aluno_curso`,
  ];
  for (const url of listUrls) {
    try {
      const { data } = await axios.get(url);
      const arr = Array.isArray(data)
        ? data
        : (data?.data || data?.rows || data?.results || data?.aluno_cursos || data?.alunos_cursos || []);
      const ids = [];
      for (const row of arr || []) {
        const cid = Number(
          row.id_curso ?? row.curso_id ?? row.idCurso ?? row.ID_CURSO ?? row.cursoId
        );
        if (cid === Number(courseId)) {
          const uid = Number(
            row.user_id ?? row.ID_USER ?? row.idUser ?? row.id_user ?? row.USER_ID
          );
          if (!Number.isNaN(uid)) ids.push(uid);
        }
      }
      if (ids.length) return Array.from(new Set(ids));
    } catch {
      /* tenta o próximo */
    }
  }
  return [];
}

/* ---------- componente ---------- */

export default function SimpleCreateNotificationModal({
  open,
  onClose,
  onSent, // callback({ enviados, falhas, ok })
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [students, setStudents] = useState([]); // APENAS role=2
  const [courses, setCourses] = useState([]);   // [{id, name}]
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [selectedCourseName, setSelectedCourseName] = useState("");

  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTitle(""); setDescription("");
    setSelectedCourseId(""); setSelectedCourseName("");

    (async () => {
      setLoading(true);
      try {
        // 1) users -> filtra no front por roleid === 2
        const resUsers = await axios.get(`${API_URL}/users`);
        const users = normalizeUsers(resUsers.data);
        const onlyStudents = users.filter((u) => Number(u.roleid) === 2);
        setStudents(onlyStudents);

        // 2) cursos
        const resCursos = await axios.get(`${API_URL}/cursos`);
        const normalizedCourses = normalizeCourses(resCursos.data);
        const unique = Array.from(
          new Map(normalizedCourses.map((c) => [c.name, c])).values()
        ).sort((a, b) => a.name.localeCompare(b.name, "pt"));
        setCourses(unique);
      } catch (e) {
        console.error("Erro a carregar alunos/cursos:", e);
        setStudents([]); setCourses([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [open]);

  const onChangeCourse = (e) => {
    const id = e.target.value;
    setSelectedCourseId(id);
    const c = courses.find((x) => String(x.id) === String(id));
    setSelectedCourseName(c?.name || "");
  };

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) { alert("Preenche o nome e a descrição."); return; }
    if (!selectedCourseId) { alert("Escolhe um curso."); return; }

    // --- 1) tenta endpoints filtrados
    let userIds = await getUserIdsForCourse(selectedCourseId);

    // --- 2) se vier vazio, tenta buscar a LISTA inteira e filtra aqui
    if (!userIds.length) {
      userIds = await getUserIdsFromFullMapping(selectedCourseId);
    }

    // **filtro crítico**: mantém só quem é ALUNO (role=2)
    const studentSet = new Set(students.map((s) => Number(s.user_id)));
    userIds = userIds.filter((id) => studentSet.has(Number(id)));

    // --- 3) fallback final: se o /users já trouxer nome do curso, tenta por nome
    if (!userIds.length && selectedCourseName) {
      const q = selectedCourseName.toLowerCase();
      userIds = students
        .filter((s) => String(s.curso || "").toLowerCase() === q)
        .map((s) => Number(s.user_id));
    }

    if (!userIds.length) { alert("Nenhum aluno encontrado para esse curso."); return; }

    setSending(true);
    let enviados = 0, falhas = 0;
    const target = `ALUNOS_CURSO:${selectedCourseName || selectedCourseId}`;

    for (const uid of userIds) {
      try {
        await createNotification({
          userId: uid,
          title,
          description,
          target,
          status: "UNREAD",
        });
        enviados++;
      } catch { falhas++; }
    }

    setSending(false);
    onSent?.({ enviados, falhas, ok: falhas === 0 });
    onClose?.();
  };

  if (!open) return null;

  return (
    <div className="scnm-backdrop">
      <div className="scnm-modal">
        <div className="scnm-header">
          <h2>Criar notificação personalizada</h2>
          <button className="scnm-close" onClick={onClose} title="Fechar">✕</button>
        </div>

        <div className="scnm-grid">
          <div className="scnm-left">
            <label className="scnm-label">Nome da notificação</label>
            <input className="scnm-input" placeholder="ex.: Nova proposta compatível"
              value={title} onChange={(e) => setTitle(e.target.value)} />

            <label className="scnm-label">Descrição</label>
            <textarea className="scnm-input" rows={5}
              placeholder="Escreve aqui a mensagem que os alunos vão receber…"
              value={description} onChange={(e) => setDescription(e.target.value)} />

            <label className="scnm-label">Curso</label>
            <select className="scnm-input"
              value={selectedCourseId} onChange={onChangeCourse} disabled={loading}>
              {loading && <option value="">A carregar cursos…</option>}
              {!loading && courses.length === 0 && <option value="">Sem cursos encontrados</option>}
              {!loading && courses.length > 0 && (
                <>
                  <option value="" disabled>Seleciona um curso…</option>
                  {courses.map((c) => (
                    <option key={`${c.id ?? c.name}`} value={c.id ?? ""}>{c.name}</option>
                  ))}
                </>
              )}
            </select>
          </div>

          <div className="scnm-right">
            <div className="scnm-prev-titlebar">Pré-visualização</div>
            <div className="scnm-preview-wrap">
              <div className="scnm-preview-card">
                <div className="scnm-avatar">🔔</div>
                <div className="scnm-content">
                  <div className="scnm-prev-title">{title || "Título da notificação"}</div>
                  <div className="scnm-prev-desc">
                    {description || "A descrição que escreveres aparece aqui para o aluno."}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scnm-actions">
          <button className="scnm-btn" onClick={onClose} disabled={sending}>Cancelar</button>
          <button className="scnm-btn scnm-btn-primary"
            onClick={handleSubmit}
            disabled={sending || loading || !selectedCourseId}>
            {sending ? "A enviar…" : "Enviar"}
          </button>
        </div>
      </div>
    </div>
  );
}
