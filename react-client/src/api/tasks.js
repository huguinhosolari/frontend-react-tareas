import api from "./client";

export async function getTasks() {
  const res = await api.get("/tasks");
  return res.data;
}

export async function createTask(title) {
  const res = await api.post("/tasks", { title });
  return res.data;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}

export async function updateTask(id, completed) {
    const res = await api.put(`/tasks/${id}`, { completed });
    return res.data;
}
