import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  getCursos,
  getInscripcionesPorAlumno,
  inscribirseEnCurso,
} from "../services/fakeApi";

export default function CursosDisponibles() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [cursos, setCursos] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function cargar() {
      const [cursosData, inscData] = await Promise.all([
        getCursos(),
        getInscripcionesPorAlumno(user.email),
      ]);
      setCursos(cursosData);
      setInscripciones(inscData);
      setLoading(false);
    }
    cargar();
  }, [user.email]);

  function yaInscripto(cursoId) {
    return inscripciones.some((i) => i.cursoId === cursoId);
  }

  async function handleInscribirse(cursoId) {
    try {
      const nueva = await inscribirseEnCurso(cursoId, user.email, user.nombre);

      setInscripciones((prev) => [...prev, nueva]);

      const mensaje = "Inscripción realizada correctamente.";
      setMsg(mensaje);
      showToast("Inscripción realizada con éxito", "success");
    } catch (error) {
      const mensaje = error?.message || "No se pudo completar la inscripción.";
      setMsg(mensaje);
      showToast(mensaje, "danger");
    }
  }

  const cursosFiltrados = cursos.filter((curso) =>
    curso.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container animate-fade">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-1">Cursos disponibles</h2>
          <p className="text-muted mb-0 small">
            Inscribite a las capacitaciones habilitadas por tu organización.
          </p>
        </div>
      </div>

      {msg && <div className="alert alert-info py-2">{msg}</div>}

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
        <p>No hay cursos disponibles que coincidan con la búsqueda.</p>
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
                  <span className="badge bg-primary">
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
                  {yaInscripto(curso.id) ? (
                    <span className="badge bg-success">
                      <i className="bi bi-check-circle me-1"></i>
                      Inscripto
                    </span>
                  ) : (
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleInscribirse(curso.id)}
                    >
                      <i className="bi bi-check2-circle me-1"></i>
                      Inscribirme
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
