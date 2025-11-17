import { useEffect, useState } from "react";
import ConfirmModal from "../components/ConfirmModal";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  createContenido,
  deleteContenido,
  getContenidosPorCurso,
  getCursosPorDocente,
  getInscriptosPorCurso,
  updateContenido,
} from "../services/fakeApi";
const initialContenidoForm = {
  titulo: "",
  tipo: "texto",
  descripcion: "",
  recurso: "",
};

export default function PanelDocente() {
  const { user } = useAuth();

  const [cursos, setCursos] = useState([]);
  const [loadingCursos, setLoadingCursos] = useState(true);

  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);

  // Inscriptos
  const [inscriptos, setInscriptos] = useState([]);
  const [loadingInscriptos, setLoadingInscriptos] = useState(false);

  // Contenidos
  const [contenidos, setContenidos] = useState([]);
  const [loadingContenidos, setLoadingContenidos] = useState(false);
  const [showContenidoModal, setShowContenidoModal] = useState(false);
  const [contenidoForm, setContenidoForm] = useState(initialContenidoForm);
  const [editingContenido, setEditingContenido] = useState(null);

  const { showToast } = useToast();
  const [showConfirmContenido, setShowConfirmContenido] = useState(false);
  const [contenidoAEliminar, setContenidoAEliminar] = useState(null);

  useEffect(() => {
    async function cargar() {
      const data = await getCursosPorDocente(user.nombre);
      setCursos(data);
      setLoadingCursos(false);
    }
    cargar();
  }, [user.nombre]);

  async function handleVerInscriptosYContenidos(curso) {
    setCursoSeleccionado(curso);

    // Inscriptos
    setLoadingInscriptos(true);
    const dataInscriptos = await getInscriptosPorCurso(curso.id);
    setInscriptos(dataInscriptos);
    setLoadingInscriptos(false);

    // Contenidos
    setLoadingContenidos(true);
    const dataContenidos = await getContenidosPorCurso(curso.id);
    setContenidos(dataContenidos);
    setLoadingContenidos(false);
  }

  /* ========== FORMULARIO CONTENIDO ========== */

  function handleOpenNuevoContenido() {
    setEditingContenido(null);
    setContenidoForm(initialContenidoForm);
    setShowContenidoModal(true);
  }

  function handleOpenEditarContenido(contenido) {
    setEditingContenido(contenido);
    setContenidoForm({
      titulo: contenido.titulo,
      tipo: contenido.tipo,
      descripcion: contenido.descripcion,
      recurso: contenido.recurso,
    });
    setShowContenidoModal(true);
  }

  function handleCloseContenidoModal() {
    setShowContenidoModal(false);
  }

  function handleContenidoChange(e) {
    const { name, value } = e.target;
    setContenidoForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleContenidoSubmit(e) {
    e.preventDefault();
    if (!cursoSeleccionado) return;

    const data = {
      titulo: contenidoForm.titulo.trim(),
      tipo: contenidoForm.tipo,
      descripcion: contenidoForm.descripcion.trim(),
      recurso: contenidoForm.recurso.trim(),
    };

    if (!data.titulo || !data.tipo) {
      alert("El título y el tipo son obligatorios.");
      return;
    }

    if (editingContenido) {
      const actualizado = await updateContenido(editingContenido.id, data);
      setContenidos((prev) =>
        prev.map((ct) => (ct.id === actualizado.id ? actualizado : ct))
      );
      showToast("Contenido actualizado", "info");
    } else {
      const nuevo = await createContenido(cursoSeleccionado.id, data);
      setContenidos((prev) => [...prev, nuevo]);
      showToast("Contenido creado", "success");
    }

    setShowContenidoModal(false);
  }

  function handleClickEliminarContenido(contenido) {
    setContenidoAEliminar(contenido);
    setShowConfirmContenido(true);
  }

  async function handleConfirmEliminarContenido() {
    if (!contenidoAEliminar) return;

    await deleteContenido(contenidoAEliminar.id);
    setContenidos((prev) =>
      prev.filter((ct) => ct.id !== contenidoAEliminar.id)
    );
    showToast("Contenido eliminado", "danger");

    setShowConfirmContenido(false);
    setContenidoAEliminar(null);
  }

  return (
    <div className="page-container animate-fade">
      <h2 className="mb-3">Mis cursos (docente)</h2>

      {loadingCursos ? (
        <p>Cargando cursos...</p>
      ) : cursos.length === 0 ? (
        <p>No tenés cursos asignados.</p>
      ) : (
        <table className="table table-hover align-middle mb-4">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Fecha</th>
              <th>Modalidad / Tipo</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cursos.map((curso) => (
              <tr key={curso.id}>
                <td>{curso.id}</td>
                <td>
                  <strong>{curso.nombre}</strong>
                </td>
                <td>{curso.fecha}</td>
                <td>
                  <span className="badge bg-secondary me-1">
                    {curso.modalidad || "—"}
                  </span>
                  <span className="badge bg-info text-dark">
                    {curso.tipo || "—"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleVerInscriptosYContenidos(curso)}
                  >
                    <i className="bi bi-people me-1"></i> Ver inscriptos
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {cursoSeleccionado && (
        <>
          <div className="card mb-4 shadow-soft border-0">
            <div className="card-header-accent">
              <h5 className="mb-0">
                Inscriptos en:{" "}
                <span className="fw-semibold">{cursoSeleccionado.nombre}</span>
              </h5>
              <small className="d-block">
                Visualizá los alumnos registrados para este curso.
              </small>
            </div>
            <div className="card-body card-body-no-radius">
              {loadingInscriptos ? (
                <p>Cargando inscriptos...</p>
              ) : inscriptos.length === 0 ? (
                <p>No hay alumnos inscriptos en este curso.</p>
              ) : (
                <table className="table table-striped mb-0">
                  <thead>
                    <tr>
                      <th>Alumno</th>
                      <th>Email</th>
                      <th>Fecha inscripción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inscriptos.map((i) => (
                      <tr key={i.id}>
                        <td>{i.alumnoNombre}</td>
                        <td>{i.alumnoEmail}</td>
                        <td>{i.fechaInscripcion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          <div className="card shadow-soft border-0">
            <div className="card-header-accent d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-0">
                  Contenido del curso:{" "}
                  <span className="fw-semibold">
                    {cursoSeleccionado.nombre}
                  </span>
                </h5>
                <small>Administrá materiales, links y evaluaciones.</small>
              </div>
              <button
                className="btn btn-sm btn-light text-primary"
                onClick={handleOpenNuevoContenido}
              >
                <i className="bi bi-plus-lg me-1"></i> Nuevo contenido
              </button>
            </div>
            <div className="card-body card-body-no-radius">
              {loadingContenidos ? (
                <p>Cargando contenidos...</p>
              ) : contenidos.length === 0 ? (
                <p>No hay contenidos cargados para este curso.</p>
              ) : (
                <table className="table table-striped mb-0">
                  <thead>
                    <tr>
                      <th>Título</th>
                      <th>Tipo</th>
                      <th>Descripción</th>
                      <th>Recurso</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {contenidos.map((ct) => (
                      <tr key={ct.id}>
                        <td>{ct.titulo}</td>
                        <td>{ct.tipo}</td>
                        <td>{ct.descripcion}</td>
                        <td>
                          {ct.tipo === "link" ? (
                            <a
                              href={ct.recurso}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ver recurso
                            </a>
                          ) : (
                            ct.recurso
                          )}
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-primary me-2"
                            onClick={() => handleOpenEditarContenido(ct)}
                          >
                            <i className="bi bi-pencil-square me-1"></i> Editar
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleClickEliminarContenido(ct)}
                          >
                            <i className="bi bi-trash me-1"></i>
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      )}

      {showContenidoModal && (
        <>
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {editingContenido ? "Editar contenido" : "Nuevo contenido"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={handleCloseContenidoModal}
                  ></button>
                </div>

                <form onSubmit={handleContenidoSubmit}>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Título</label>
                      <input
                        type="text"
                        name="titulo"
                        className="form-control"
                        value={contenidoForm.titulo}
                        onChange={handleContenidoChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Tipo</label>
                      <select
                        name="tipo"
                        className="form-select"
                        value={contenidoForm.tipo}
                        onChange={handleContenidoChange}
                      >
                        <option value="texto">Texto</option>
                        <option value="link">Link</option>
                        <option value="archivo">Archivo (simulado)</option>
                        <option value="examen">Examen / Evaluación</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Descripción</label>
                      <textarea
                        name="descripcion"
                        className="form-control"
                        rows="3"
                        value={contenidoForm.descripcion}
                        onChange={handleContenidoChange}
                      ></textarea>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Recurso (texto, URL, nombre de archivo, etc.)
                      </label>
                      <input
                        type="text"
                        name="recurso"
                        className="form-control"
                        value={contenidoForm.recurso}
                        onChange={handleContenidoChange}
                      />
                    </div>
                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleCloseContenidoModal}
                    >
                      Cancelar
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {editingContenido ? "Guardar cambios" : "Crear contenido"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show"></div>
        </>
      )}
      <ConfirmModal
        show={showConfirmContenido}
        title="Eliminar contenido"
        message={
          contenidoAEliminar
            ? `¿Seguro que querés eliminar el contenido "${contenidoAEliminar.titulo}"?`
            : "¿Seguro que querés eliminar este contenido?"
        }
        confirmText="Eliminar"
        confirmVariant="danger"
        cancelText="Cancelar"
        onConfirm={handleConfirmEliminarContenido}
        onCancel={() => {
          setShowConfirmContenido(false);
          setContenidoAEliminar(null);
        }}
      />
    </div>
  );
}
