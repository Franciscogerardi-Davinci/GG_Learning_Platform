import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  cancelarInscripcion,
  getContenidosPorCurso,
  getInscripcionesDetalladasPorAlumno,
} from "../services/fakeApi";

import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../context/ToastContext";
export default function MisInscripciones() {
  const { user } = useAuth();

  const [inscripciones, setInscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);
  const [contenidos, setContenidos] = useState([]);
  const [loadingContenidos, setLoadingContenidos] = useState(false);
  const { showToast } = useToast();

  const [showConfirmCancelar, setShowConfirmCancelar] = useState(false);
  const [inscripcionACancelar, setInscripcionACancelar] = useState(null);

  useEffect(() => {
    async function cargar() {
      const data = await getInscripcionesDetalladasPorAlumno(user.email);
      setInscripciones(data);
      setLoading(false);
    }
    cargar();
  }, [user.email]);

  async function handleVerContenido(inscripcion) {
    if (!inscripcion.curso) return;

    setCursoSeleccionado(inscripcion.curso);
    setLoadingContenidos(true);
    const data = await getContenidosPorCurso(inscripcion.curso.id);
    setContenidos(data);
    setLoadingContenidos(false);
  }

  function handleClickCancelar(inscripcion) {
    setInscripcionACancelar(inscripcion);
    setShowConfirmCancelar(true);
  }

  async function handleConfirmCancelar() {
    if (!inscripcionACancelar) return;

    await cancelarInscripcion(inscripcionACancelar.id);

    setInscripciones((prev) =>
      prev.filter((i) => i.id !== inscripcionACancelar.id)
    );

    showToast("Inscripción cancelada", "danger");
    setMsg("Inscripción cancelada correctamente.");

    if (
      cursoSeleccionado &&
      inscripcionACancelar.curso &&
      cursoSeleccionado.id === inscripcionACancelar.curso.id
    ) {
      setCursoSeleccionado(null);
      setContenidos([]);
    }

    setShowConfirmCancelar(false);
    setInscripcionACancelar(null);
  }

  return (
    <div className="page-container animate-fade">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-1">Mis inscripciones</h2>
          <p className="text-muted mb-0 small">
            Consultá los cursos en los que estás inscripto y accedé a su
            contenido.
          </p>
        </div>
      </div>

      {msg && <div className="alert alert-info py-2">{msg}</div>}

      {loading ? (
        <p>Cargando inscripciones...</p>
      ) : inscripciones.length === 0 ? (
        <p>No estás inscripto en ningún curso.</p>
      ) : (
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Curso</th>
              <th>Docente</th>
              <th>Fecha curso</th>
              <th>Fecha inscripción</th>
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {inscripciones.map((i) => (
              <tr key={i.id}>
                <td>
                  {i.curso ? (
                    <strong>{i.curso.nombre}</strong>
                  ) : (
                    <span className="badge bg-danger">
                      <i className="bi bi-x-circle me-1"></i> Curso eliminado
                    </span>
                  )}
                </td>
                <td>{i.curso?.docente || "-"}</td>
                <td>{i.curso?.fecha || "-"}</td>
                <td>{i.fechaInscripcion}</td>
                <td className="text-end">
                  {i.curso && (
                    <>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => handleVerContenido(i)}
                      >
                        <i className="bi bi-journal-text me-1"></i>
                        Contenido
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleClickCancelar(i)}
                      >
                        <i className="bi bi-x-circle me-1"></i>
                        Cancelar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {cursoSeleccionado && (
        <div className="card mt-4 shadow-soft border-0 animate-slide-up">
          <div className="card-header-accent">
            <h5 className="mb-0">
              Contenido de:{" "}
              <span className="fw-semibold">{cursoSeleccionado.nombre}</span>
            </h5>
            <small>Material publicado por el docente para este curso.</small>
          </div>
          <div className="card-body card-body-no-radius">
            {loadingContenidos ? (
              <p>Cargando contenidos...</p>
            ) : contenidos.length === 0 ? (
              <p>Este curso todavía no tiene contenidos cargados.</p>
            ) : (
              <ul className="list-group">
                {contenidos.map((ct) => (
                  <li key={ct.id} className="list-group-item">
                    <h5 className="mb-1 d-flex align-items-center justify-content-between">
                      <span>{ct.titulo}</span>
                      <span className="badge-soft badge-soft-success text-uppercase">
                        {ct.tipo}
                      </span>
                    </h5>
                    {ct.descripcion && <p className="mb-1">{ct.descripcion}</p>}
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
      )}
      <ConfirmModal
        show={showConfirmCancelar}
        title="Cancelar inscripción"
        message={
          inscripcionACancelar && inscripcionACancelar.curso
            ? `¿Seguro que querés cancelar tu inscripción al curso "${inscripcionACancelar.curso.nombre}"?`
            : "¿Seguro que querés cancelar tu inscripción a este curso?"
        }
        confirmText="Cancelar inscripción"
        confirmVariant="danger"
        cancelText="Volver"
        onConfirm={handleConfirmCancelar}
        onCancel={() => {
          setShowConfirmCancelar(false);
          setInscripcionACancelar(null);
        }}
      />
    </div>
  );
}
