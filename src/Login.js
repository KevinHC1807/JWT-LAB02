import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });

      const text = await res.text();

      if (!res.ok) {
        setError("Usuario o contraseña incorrectos");
        return;
      }

      const data = JSON.parse(text);
      localStorage.setItem("token", data.accessToken);
      navigate("/dashboard");

    } catch (error) {
      setError("Error al conectar con el servidor");
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2 className="card-title">Iniciar Sesión</h2>
        <p className="card-subtitle">Kevin Ivan Hernandez Castro</p>

        <input
          className="input"
          placeholder="Usuario"
          onChange={e => setUsername(e.target.value)}
        />
        <input
          className="input"
          type="password"
          placeholder="Contraseña"
          onChange={e => setPassword(e.target.value)}
        />

        {error && <p className="error-msg">{error}</p>}

        <button className="btn" onClick={handleLogin}>Entrar</button>
      </div>
    </div>
  );
}

export default Login;
