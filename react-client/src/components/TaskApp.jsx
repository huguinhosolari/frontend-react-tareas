import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask } from "../api/tasks";
import { logout } from "../api/auth";

export default function TaskApp({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error("Error cargando tareas", err);
      if (err.response?.status === 401) {
        // token inválido
        logout();
        onLogout();
      }
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask = await createTask(title);
    setTasks([...tasks, newTask]);
    setTitle("");
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Hola, {user?.name ?? "usuario"} 👋</h2>
      <button onClick={handleLogout} style={{ marginBottom: 20 }}>
        Cerrar sesión
      </button>

      <form onSubmit={handleCreate} style={{ marginBottom: 20 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nueva tarea"
          style={{ padding: 6, width: "70%" }}
        />
        <button type="submit" style={{ padding: "6px 12px", marginLeft: 8 }}>
          Agregar
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "6px 8px",
              border: "1px solid #ddd",
              marginBottom: 6,
            }}
          >
            <span>{t.title}</span>
            <button onClick={() => handleDelete(t.id)}>🗑</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
