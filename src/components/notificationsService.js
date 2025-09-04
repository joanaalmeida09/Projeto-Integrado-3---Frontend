// src/components/notificationsService.js
import axios from "axios";

// Se tiveres VITE_API_URL usa-a; senão usa localhost:8000
const API_URL =
  (import.meta && import.meta.env && import.meta.env.VITE_API_URL) ||
  "http://localhost:8000";

// -------- Notificações --------
export async function getUserNotifications(userId) {
  const { data } = await axios.get(`${API_URL}/notificacoes/user/${userId}`);
  return data;
}

export async function getUnreadCount(userId) {
  const { data } = await axios.get(
    `${API_URL}/notificacoes/user/${userId}/unread-count`
  );
  return data.total;
}

export async function markAsRead(notificacaoId) {
  await axios.patch(`${API_URL}/notificacoes/${notificacaoId}/read`);
}

export async function markAllAsRead(userId) {
  await axios.patch(`${API_URL}/notificacoes/user/${userId}/read-all`);
}

// -------- Propostas (para admin aprovar, se precisares no front) --------
export async function aprovarProposta(propostaId) {
  const { data } = await axios.put(
    `${API_URL}/propostas/${propostaId}/aprovar`
  );
  return data;
}

/* ================================
   🔔 Criar notificação (novo)
   Backend espera:
   { user_id, titulonotificacao, descricao, alvo_notificacao, status? }
   ================================ */
export async function createNotification({
  userId,
  title,
  description,
  target, // string para o campo alvo_notificacao
  status = "UNREAD",
}) {
  const payload = {
    user_id: userId,
    titulonotificacao: title,
    descricao: description,
    alvo_notificacao: target || "GENERIC",
    status,
  };
  const { data } = await axios.post(`${API_URL}/notificacoes`, payload);
  return data;
}
