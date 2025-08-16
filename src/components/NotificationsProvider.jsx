// src/components/NotificationsProvider.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  getUserNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
} from "./notificationsService";

const NotifCtx = createContext(null);

export function NotificationsProvider({ userId, children }) {
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const [list, count] = await Promise.all([
        getUserNotifications(userId),
        getUnreadCount(userId),
      ]);
      setItems(list);
      setUnread(count);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 15000); // polling simples de 15s
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const value = useMemo(
    () => ({
      items,
      unread,
      loading,
      refresh: load,
      markOne: async (id) => {
        await markAsRead(id);
        setItems((prev) =>
          prev.map((n) =>
            n.id_notificacao === id ? { ...n, status: "READ", lida_em: new Date().toISOString() } : n
          )
        );
        setUnread((u) => Math.max(0, u - 1));
      },
      markAll: async () => {
        await markAllAsRead(userId);
        setItems((prev) => prev.map((n) => ({ ...n, status: "READ", lida_em: n.lida_em || new Date().toISOString() })));
        setUnread(0);
      },
    }),
    [items, unread, loading, userId]
  );

  return <NotifCtx.Provider value={value}>{children}</NotifCtx.Provider>;
}

export function useNotifications() {
  const ctx = useContext(NotifCtx);
  if (!ctx) throw new Error("useNotifications deve ser usado dentro de <NotificationsProvider>");
  return ctx;
}
