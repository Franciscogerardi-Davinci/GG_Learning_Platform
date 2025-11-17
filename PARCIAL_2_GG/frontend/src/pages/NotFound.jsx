import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-container d-flex flex-column align-items-center justify-content-center text-center animate-fade" style={{ minHeight: "60vh" }}>
      <div className="mb-4">
        <div className="display-1 fw-bold text-primary">404</div>
        <h2 className="fw-semibold mb-2">Página no encontrada</h2>
        <p className="text-muted mb-4">
          Lo sentimos, la página que intentás acceder no existe o ha sido movida.
        </p>
        <Link to="/" className="btn btn-primary">
          <i className="bi bi-house-door me-1"></i>
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
