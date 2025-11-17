export default function Footer() {
  return (
    <footer className="app-footer mt-5 py-3 border-top">
      <div className="container-fluid px-4 d-flex flex-column flex-sm-row justify-content-between align-items-center small">

        {/* Izquierda */}
        <div className="mb-2 mb-sm-0 text-center text-sm-start">
          <strong className="footer-brand">GG Learning Platform</strong>
          <div className="text-muted">
            Sistema de gestión de capacitaciones y contenidos.
          </div>
        </div>

        {/* Centro */}
        <div className="text-muted text-center my-2 my-sm-0">
          © {new Date().getFullYear()} GG – Todos los derechos reservados.
        </div>

        {/* Derecha */}
        <div className="text-center text-sm-end">
          <span className="text-muted">
            Desarrollado por el equipo <strong>GG</strong>
          </span>
        </div>

      </div>
    </footer>
  );
}
