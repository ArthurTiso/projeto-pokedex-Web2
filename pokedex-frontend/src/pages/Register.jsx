import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { authApi } from "../services/api";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await authApi.signUp({ name, email, password });
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="card form narrow" onSubmit={handleSubmit}>
      <h1>Registro</h1>
      <label>
        Nome
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Senha
        <input type="password" minLength={4} value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      <ErrorMessage>{error}</ErrorMessage>
      <button type="submit" className="primary">Registrar</button>
      <p>Já tem conta? <Link to="/login">Entre</Link></p>
    </form>
  );
}
