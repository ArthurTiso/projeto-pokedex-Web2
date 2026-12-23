import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <img src="/favicon.svg" alt="" width="28" height="28" />
        Pokédex
      </Link>
      {user ? (
        <>
          <NavLink to="/collection">Sua Coleção</NavLink>
          <NavLink to="/teams">Times</NavLink>
          <NavLink to="/regions">Regiões</NavLink>
          <NavLink to="/maps">Mapas</NavLink>
          <button className="logout" onClick={logout}>Sair</button>
        </>
      ) : (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Registrar</NavLink>
        </>
      )}
      <ThemeToggle />
    </nav>
  );
}
