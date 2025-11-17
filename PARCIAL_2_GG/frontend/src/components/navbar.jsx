import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isLogged, user, role, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Gestor de Cursos
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Inicio
              </NavLink>
            </li>

            {role === "admin" && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/cursos">
                  <i className="bi bi-gear-wide-connected me-1"></i>
                  Panel Admin
                </NavLink>
              </li>
            )}

            {role === "alumno" && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/cursos-disponibles">
                    <i className="bi bi-journal-bookmark me-1"></i>
                    Cursos
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/mis-inscripciones">
                    <i className="bi bi-list-check me-1"></i>
                    Mis cursos
                  </NavLink>
                </li>
              </>
            )}

            {role === "docente" && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/docente/cursos">
                  <i className="bi bi-mortarboard me-1"></i>
                  Mis cursos
                </NavLink>
              </li>
            )}
          </ul>

          <ul className="navbar-nav">
            {!isLogged ? (
              <li className="nav-item">
                <NavLink className="nav-link" to="/login">
                  Iniciar sesión
                </NavLink>
              </li>
            ) : (
              <>
                <li className="nav-item text-white mt-2 me-3">
                  Hola, {user.nombre} ({role})
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-sm btn-outline-light"
                    onClick={logout}
                  >
                    Cerrar sesión
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
