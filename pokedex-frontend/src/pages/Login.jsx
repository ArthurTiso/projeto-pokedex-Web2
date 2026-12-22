import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { useAuth } from "../contexts/AuthContext";
import { authApi } from "../services/api";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const { userId, name } = await authApi.login({ email, password });
      login({ id: userId, name, email });
      navigate("/collection");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="card form narrow" onSubmit={handleSubmit}>
      <h1>Login</h1>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Senha
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      <ErrorMessage>{error}</ErrorMessage>
      <button type="submit" className="primary">Entrar</button>
      <p>Não tem conta? <Link to="/register">Registre-se</Link></p>
    </form>
  );
}
