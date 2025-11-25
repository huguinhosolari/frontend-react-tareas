import api from "./client";

export async function login(email, password) {
  const res = await api.post("/login", { email, password });
  // esperamos { user, token }
  localStorage.setItem("api_token", res.data.token);
  return res.data;
}

export function logout() {
  localStorage.removeItem("api_token");
}
