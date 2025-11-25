import { useEffect, useState } from "react";
import Login from "./components/Login";
import TaskApp from "./components/TaskApp";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("api_token");
    if (token) setUser({ name: "Usuario" });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",          
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1e1e1e",
        color: "#fff",
      }}
    >
      {!user ? (
        <Login onLogin={setUser} />
      ) : (
        <TaskApp user={user} onLogout={() => setUser(null)} />
      )}
    </div>
  );
}


export default App;
