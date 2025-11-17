import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getContenidosPorCurso, getCursos } from "../services/fakeApi";

export default function CursoDetalle() {
  const { id } = useParams();
  const [curso, setCurso] = useState(null);
  const [contenidos, setContenidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      const all = await getCursos();
      const found = all.find((c) => c.id === Number(id));
      setCurso(found);

      if (found) {
        const cont = await getContenidosPorCurso(found.id);
        setContenidos(cont);
      }
      setLoading(false);
    }
    cargar();
  }, [id]);

  if (loading) return <div className="page-container">Cargando curso...</div>;

  if (!curso)
    return (
      <div className="page-container">
        <p>El curso no existe o fue eliminado.</p>
        <Link to="/cursos-disponibles" className="btn btn-primary btn-sm">
          Volver a cursos
        </Link>
      </div>
    );

  return (
    <div className="page-container animate-fade">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-1">{curso.nombre}</h2>
          <p className="text-muted mb-0 small">
            Dictado por {curso.docente} – Fecha: {curso.fecha}
          </p>
        </div>
        <Link to="/cursos-disponibles" className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-arrow-left me-1"></i>
          Volver
        </Link>
      </div>

      {curso.descripcion && (
        <div className="card card-section mb-4 border-0">
          <h5>Descripción del curso</h5>
          <p className="mb-0 small text-muted">{curso.descripcion}</p>
        </div>
      )}

      <div className="card shadow-soft border-0">
        <div className="card-header-accent">
          <h5 className="mb-0">Contenido publicado</h5>
          <small>Material disponible para los participantes.</small>
        </div>
        <div className="card-body card-body-no-radius">
          {contenidos.length === 0 ? (
            <p className="mb-0">Este curso todavía no tiene contenidos cargados.</p>
          ) : (
            <ul className="list-group">
              {contenidos.map((ct) => (
                <li key={ct.id} className="list-group-item">
                  <h6 className="mb-1 d-flex justify-content-between">
                    <span>{ct.titulo}</span>
                    <span className="badge-soft badge-soft-success text-uppercase">
                      {ct.tipo}
                    </span>
                  </h6>
                  {ct.descripcion && (
                    <p className="mb-1 small">{ct.descripcion}</p>
                  )}
                  {ct.recurso && (
                    <div>
                      {ct.tipo === "link" ? (
                        <a href={ct.recurso} target="_blank" rel="noreferrer">
                          <i className="bi bi-box-arrow-up-right me-1"></i>
                          Abrir recurso
                        </a>
                      ) : (
                        <small className="text-muted">{ct.recurso}</small>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
