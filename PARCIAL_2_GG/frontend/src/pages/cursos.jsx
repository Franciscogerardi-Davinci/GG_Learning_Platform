import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../context/ToastContext";
import {
  createCurso,
  deleteCurso,
  getCursos,
  updateCurso,
} from "../services/fakeApi";

export default function Cursos() {
  const { showToast } = useToast();

  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingCurso, setEditingCurso] = useState(null);

  const [form, setForm] = useState({
    nombre: "",
    docente: "",
    fecha: "",
    cupo: 0,
    tipo: "",
    modalidad: "",
    estado: "publicado",
    descripcion: "",
  });

  const [search, setSearch] = useState("");

  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [cursoAEliminar, setCursoAEliminar] = useState(null);

  useEffect(() => {
    async function cargar() {
      const data = await getCursos();
      setCursos(data);
      setLoading(false);
    }
    cargar();
  }, []);

  function handleNew() {
    setEditingCurso(null);
    setForm({
      nombre: "",
      docente: "",
      fecha: "",
      cupo: 0,
      tipo: "",
      modalidad: "",
      estado: "publicado",
      descripcion: "",
    });
    setShowModal(true);
  }

  function handleEdit(curso) {
    setEditingCurso(curso);
    setForm({
      nombre: curso.nombre || "",
      docente: curso.docente || "",
      fecha: curso.fecha || "",
      cupo: curso.cupo || 0,
      tipo: curso.tipo || "",
      modalidad: curso.modalidad || "",
      estado: curso.estado || "publicado",
      descripcion: curso.descripcion || "",
    });
    setShowModal(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "cupo" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (editingCurso) {
        const actualizado = await updateCurso(editingCurso.id, form);
        setCursos((prev) =>
          prev.map((c) => (c.id === editingCurso.id ? actualizado : c))
        );
        showToast("Curso actualizado", "info");
      } else {
        const nuevo = await createCurso(form);
        setCursos((prev) => [...prev, nuevo]);
        showToast("Curso creado correctamente", "success");
      }

      setShowModal(false);
      setEditingCurso(null);
    } catch (error) {
      console.error(error);
      showToast("Error al guardar el curso", "danger");
    }
  }

  function handleClickDelete(curso) {
    setCursoAEliminar(curso);
    setShowConfirmDelete(true);
  }

  async function handleConfirmDelete() {
    if (!cursoAEliminar) return;

    try {
      await deleteCurso(cursoAEliminar.id);
      setCursos((prev) => prev.filter((c) => c.id !== cursoAEliminar.id));
      showToast("Curso eliminado correctamente", "danger");
    } catch (error) {
      console.error(error);
      showToast("Error al eliminar el curso", "danger");
    } finally {
      setShowConfirmDelete(false);
      setCursoAEliminar(null);
    }
  }

  const cursosFiltrados = cursos.filter((curso) =>
    curso.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container animate-fade">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-1">Gestión de cursos</h2>
          <p className="text-muted mb-0 small">
            Alta, edición y eliminación de cursos y workshops.
          </p>
        </div>
        <button className="btn btn-success" onClick={handleNew}>
          <i className="bi bi-plus-lg me-1"></i>
          Nuevo curso
        </button>
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar cursos por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Cargando cursos...</p>
      ) : cursosFiltrados.length === 0 ? (
        <p>No hay cursos cargados.</p>
      ) : (
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Docente</th>
              <th>Fecha</th>
              <th>Cupo</th>
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cursosFiltrados.map((curso) => (
              <tr key={curso.id}>
                <td>{curso.id}</td>
                <td>
                  <strong>{curso.nombre}</strong>
                </td>
                <td>{curso.docente}</td>
                <td>{curso.fecha}</td>
                <td>
                  <span className="badge bg-secondary">
                    {curso.cupo} {curso.cupo === 1 ? "vacante" : "vacantes"}
                  </span>
                </td>
                <td className="text-end">
                  <Link
                    to={`/curso/${curso.id}`}
                    className="btn btn-sm btn-outline-secondary me-2"
                  >
                    <i className="bi bi-eye me-1"></i>
                    Ver
                  </Link>

                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEdit(curso)}
                  >
                    <i className="bi bi-pencil-square me-1"></i>
                    Editar
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleClickDelete(curso)}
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

      {/* MODAL ALTA/EDICIÓN DE CURSO */}
      {showModal && (
        <>
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {editingCurso ? "Editar curso" : "Nuevo curso"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => {
                      setShowModal(false);
                      setEditingCurso(null);
                    }}
                  ></button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Nombre</label>
                      <input
                        type="text"
                        className="form-control"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Docente</label>
                      <input
                        type="text"
                        className="form-control"
                        name="docente"
                        value={form.docente}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Fecha</label>
                      <input
                        type="date"
                        className="form-control"
                        name="fecha"
                        value={form.fecha}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Cupo</label>
                      <input
                        type="number"
                        className="form-control"
                        name="cupo"
                        value={form.cupo}
                        min={0}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Tipo</label>
                      <select
                        className="form-select"
                        name="tipo"
                        value={form.tipo}
                        onChange={handleChange}
                      >
                        <option value="">Seleccionar</option>
                        <option value="curso">Curso</option>
                        <option value="workshop">Workshop</option>
                        <option value="programa">Programa</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Modalidad</label>
                      <select
                        className="form-select"
                        name="modalidad"
                        value={form.modalidad}
                        onChange={handleChange}
                      >
                        <option value="">Seleccionar</option>
                        <option value="online">Online</option>
                        <option value="presencial">Presencial</option>
                        <option value="mixto">Mixto</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Estado</label>
                      <select
                        className="form-select"
                        name="estado"
                        value={form.estado}
                        onChange={handleChange}
                      >
                        <option value="publicado">Publicado</option>
                        <option value="borrador">Borrador</option>
                        <option value="cerrado">Cerrado</option>
                      </select>
                    </div>

                    <div className="mb-0">
                      <label className="form-label">Descripción</label>
                      <textarea
                        className="form-control"
                        name="descripcion"
                        rows="3"
                        value={form.descripcion}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setShowModal(false);
                        setEditingCurso(null);
                      }}
                    >
                      Cancelar
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Guardar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}

      {/* MODAL CONFIRMACIÓN ELIMINAR */}
      <ConfirmModal
        show={showConfirmDelete}
        title="Eliminar curso"
        message={
          cursoAEliminar
            ? `¿Seguro que querés eliminar el curso "${cursoAEliminar.nombre}"?`
            : "¿Seguro que querés eliminar este curso?"
        }
        confirmText="Eliminar"
        confirmVariant="danger"
        cancelText="Cancelar"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setShowConfirmDelete(false);
          setCursoAEliminar(null);
        }}
      />
    </div>
  );
}
