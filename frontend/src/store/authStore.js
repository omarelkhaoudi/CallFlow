import { create } from "zustand";
import { api } from "../api/client";

const demoUsers = {
  "admin@callflow.test": { id: "demo-admin", name: "Omar Benali", email: "admin@callflow.test", role: "ADMIN", phone: "+212600000001" },
  "manager@callflow.test": { id: "demo-manager", name: "Sara Idrissi", email: "manager@callflow.test", role: "MANAGER", phone: "+212600000002" },
  "agent@callflow.test": { id: "demo-agent", name: "Yassine Amrani", email: "agent@callflow.test", role: "AGENT", phone: "+212600000003" }
};

function persistSession(user, token) {
  localStorage.setItem("callflow_token", token);
  localStorage.setItem("callflow_user", JSON.stringify(user));
  return { user, token };
}

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("callflow_user") || "null"),
  token: localStorage.getItem("callflow_token"),
  login: async (values) => {
    try {
      const { data } = await api.post("/auth/login", values);
      set(persistSession(data.user, data.token));
    } catch (error) {
      const demoUser = demoUsers[values.email];
      if (!demoUser || values.password !== "password123") throw error;
      set(persistSession(demoUser, "demo-token"));
    }
  },
  register: async (values) => {
    try {
      const { data } = await api.post("/auth/register", values);
      set(persistSession(data.user, data.token));
    } catch {
      const user = { id: crypto.randomUUID(), name: values.name, email: values.email, phone: values.phone, role: values.role || "AGENT" };
      set(persistSession(user, "demo-token"));
    }
  },
  logout: () => {
    localStorage.removeItem("callflow_token");
    localStorage.removeItem("callflow_user");
    set({ user: null, token: null });
  }
}));
