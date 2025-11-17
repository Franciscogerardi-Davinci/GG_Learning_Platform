import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { isLogged, role } = useAuth();

  return (
    <div className="home-page animate-fade">

     
      <section className="py-5 mb-4 hero-section">
        <div className="container-fluid px-4">
          <div className="row align-items-center">
            <div className="col-md-7">
              <h1 className="display-5 fw-bold mb-3">
                Plataforma integral de capacitación y gestión del aprendizaje
              </h1>
              <p className="lead mb-4">
                Centralizá tus cursos, materiales, evaluaciones y usuarios en un único sistema.
                Ideal para empresas, instituciones educativas y organizaciones que brindan programas de formación.
              </p>

              {!isLogged ? (
                <Link to="/login" className="btn btn-primary btn-lg">
                  Comenzar ahora
                </Link>
              ) : (
                <Link
                  to={
                    role === "admin"
                      ? "/cursos"
                      : role === "docente"
                      ? "/docente/cursos"
                      : "/cursos-disponibles"
                  }
                  className="btn btn-primary btn-lg"
                >
                  Ir al panel
                </Link>
              )}
            </div>

            <div className="col-md-5 mt-4 mt-md-0">
              <div className="card border-0 shadow-soft p-3">
                <h5 className="mb-3">
                  <i className="bi bi-bar-chart-line me-2"></i>
                  ¿Por qué elegir esta plataforma?
                </h5>
                <ul className="small mb-0">
                  <li className="mb-2">✔️ Gestión completa de cursos y capacitaciones.</li>
                  <li className="mb-2">✔️ Administración de materiales, documentación y contenido.</li>
                  <li className="mb-2">✔️ Seguimiento de progreso y actividad por usuario.</li>
                  <li className="mb-2">✔️ Roles definidos para una operación segura y escalable.</li>
                  <li className="mb-2">✔️ Arquitectura lista para API real y base de datos.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-5">
        <div className="section-title">
          <div className="section-title-icon">
            <i className="bi bi-grid"></i>
          </div>
          <h2 className="h4 mb-0">Funcionalidades principales</h2>
        </div>

        <p className="text-muted small mb-4">
          La plataforma está diseñada para adaptarse a cualquier necesidad de capacitación interna o externa.
        </p>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card border-0 card-section h-100">
              <h5 className="mb-2">
                <i className="bi bi-journal-bookmark-fill me-2 text-primary"></i>
                Gestión de cursos
              </h5>
              <p className="small">
                Creá, organizá y administrá cursos, programas y talleres de forma centralizada.
              </p>
              <ul className="small mb-0">
                <li>ABM completo.</li>
                <li>Programación de fechas.</li>
                <li>Control de cupos.</li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 card-section h-100">
              <h5 className="mb-2">
                <i className="bi bi-people-fill me-2 text-success"></i>
                Gestión de usuarios
              </h5>
              <p className="small">
                Roles flexibles para asegurar una operación organizada en cualquier institución.
              </p>
              <ul className="small mb-0">
                <li>Administrador.</li>
                <li>Instructor / capacitador.</li>
                <li>Participante / alumno.</li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 card-section h-100">
              <h5 className="mb-2">
                <i className="bi bi-folder2-open me-2 text-danger"></i>
                Materiales y contenido
              </h5>
              <p className="small">
                Cargá documentos, links, evaluaciones y contenido formativo para cada curso.
              </p>
              <ul className="small mb-0">
                <li>Biblioteca de materiales.</li>
                <li>Evaluaciones y actividades.</li>
                <li>Control de acceso por usuario.</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      <section className="mb-5">
        <div className="section-title">
          <div className="section-title-icon">
            <i className="bi bi-check-circle"></i>
          </div>
          <h2 className="h4 mb-0">Beneficios para tu organización</h2>
        </div>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card border-0 card-section h-100">
              <h5 className="mb-2">Automatización del proceso de capacitación</h5>
              <p className="small text-muted mb-0">
                Inscripciones, materiales y seguimiento centralizados para ahorrar tiempo operativo.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card border-0 card-section h-100">
              <h5 className="mb-2">Experiencia unificada para los usuarios</h5>
              <p className="small text-muted mb-0">
                Un único punto de acceso para alumnos, docentes y administradores.
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
