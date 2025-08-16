// src/components/NotificationBell.jsx
import React, { useEffect, useRef, useState } from "react";
import { useNotifications } from "./NotificationsProvider";

export default function NotificationBell() {
  const { items, unread, loading, refresh, markOne, markAll } = useNotifications();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Fechar ao clicar fora
  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div style={{ position: "relative" }} ref={dropdownRef}>
      <button
        onClick={() => { setOpen((o) => !o); if (!open) refresh(); }}
        style={{ background: "transparent", border: "none", cursor: "pointer", position: "relative", fontSize: 20 }}
        aria-label="Notificações"
        title="Notificações"
      >
        🔔
        {unread > 0 && (
          <span style={{
            position: "absolute", top: -2, right: -6, minWidth: 18, height: 18,
            padding: "0 5px", borderRadius: 10, background: "#dc2626", color: "#fff",
            fontSize: 12, display: "inline-flex", alignItems: "center", justifyContent: "center"
          }}>
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div style={{
          position: "absolute", right: 0, marginTop: 8, width: 360, maxHeight: 420, overflowY: "auto",
          background: "#fff", border: "1px solid #eee", borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,.08)", zIndex: 1000
        }}>
          <div style={{ padding: 12, borderBottom: "1px solid #f2f2f2", display: "flex", justifyContent: "space-between" }}>
            <strong>Notificações</strong>
            <div>
              <button onClick={markAll} disabled={unread === 0} style={{ fontSize: 12, marginRight: 8 }}>
                Marcar todas
              </button>
              <button onClick={refresh} style={{ fontSize: 12 }}>
                Atualizar
              </button>
            </div>
          </div>

          {loading && <div style={{ padding: 16 }}>A carregar…</div>}

          {!loading && items.length === 0 && (
            <div style={{ padding: 16, color: "#777" }}>Sem notificações.</div>
          )}

          {!loading && items.map((n) => (
            <div key={n.id_notificacao}
                 style={{ padding: 12, borderBottom: "1px solid #f6f6f6", background: n.status === "UNREAD" ? "#f9fafb" : "#fff" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{n.titulonotificacao}</div>
                  <div style={{ fontSize: 13, opacity: .85 }}>{n.descricao}</div>
                  <div style={{ fontSize: 11, opacity: .6, marginTop: 4 }}>
                    {new Date(n.createdAt).toLocaleString()}
                  </div>
                </div>
                {n.status === "UNREAD" && (
                  <button onClick={() => markOne(n.id_notificacao)} style={{ fontSize: 12, alignSelf: "center" }}>
                    Lida
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
