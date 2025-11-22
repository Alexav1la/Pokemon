import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-dark" style={{ backgroundColor: '#ee0606' }}>
      <div className="container-fluid">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <img src="Pokeweb/src/assets/Pokemon.png" alt="Pokemon Logo" height="50" />
          <span className="fs-3 fw-bold">PokeWeb</span>
        </Link>
        <div className="d-flex gap-3">
          <Link to="/" className="text-white text-decoration-none fw-bold">Inicio</Link>
          <Link to="/listado" className="text-white text-decoration-none fw-bold">Pokédex</Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;