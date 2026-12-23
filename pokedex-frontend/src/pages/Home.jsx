import { Link, useNavigate } from "react-router-dom";
import Credits from "../components/Credits";
import { useAuth } from "../contexts/AuthContext";

export default function Home() {
  const { user, loginAsGuest } = useAuth();
  const navigate = useNavigate();

  function enterAsGuest() {
    loginAsGuest();
    navigate("/collection");
  }

  return (
    <div className="home">
      <section className="hero">
        <img src="/favicon.svg" alt="" width="96" height="96" />
        <h1>Pokédex</h1>
        <p>Cadastre pokémons, organize suas regiões e monte times de até 6 integrantes.</p>
        <div className="actions">
          {user ? (
            <Link className="button primary" to="/collection">Ver coleção</Link>
          ) : (
            <>
              <Link className="button primary" to="/login">Entrar</Link>
              <Link className="button" to="/register">Criar conta</Link>
              <button onClick={enterAsGuest}>Entrar como convidado</button>
            </>
          )}
        </div>
        {!user && <p>Como convidado, você testa tudo sem criar conta e nada é salvo.</p>}
      </section>
      <Credits />
    </div>
  );
}
