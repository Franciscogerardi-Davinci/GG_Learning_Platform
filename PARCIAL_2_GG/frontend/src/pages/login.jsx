import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const { login, isLogged } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  const { showToast } = useToast();

  useEffect(() => {
    if (isLogged) {
      navigate("/");
    }
  }, [isLogged, navigate]);

  function handleSubmit(e) {
    e.preventDefault();

    const res = login(email, password);

    if (!res.ok) {
      setError(res.message);
      return;
    }

    setError("");
    navigate("/");
    showToast("Sesión iniciada", "success");

  }

  return (
    <div className="login-page animate-fade">
      <div className="login-inner d-flex justify-content-center align-items-center">
        <div className="col-12 col-sm-9 col-md-7 col-lg-4">
          <div className="text-center mb-3">
            <div className="login-logo mb-2">
              <i className="bi bi-mortarboard-fill"></i>
            </div>
            <h1 className="h4 mb-1">Gestor de Cursos y Workshops</h1>
            <p className="text-muted small mb-0">
              Ingresá con uno de los usuarios de prueba para explorar la
              plataforma.
            </p>
          </div>

          <div className="card login-card border-0 shadow-medium">
            <div className="card-body p-4">
              <h2 className="h5 mb-3 text-center">
                <span className="me-2" role="img" aria-label="lock">🔐</span>
                Iniciar sesión
              </h2>

              {error && (
                <div className="alert alert-danger py-2">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="mt-3">
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="usuario@demo.com"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-key"></i>
                    </span>
                    <input
                      type="password"
                      className="form-control"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••"
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Ingresar
                </button>
              </form>

              <div className="mt-4 text-center">
                <small className="text-muted d-block mb-1">
                  Usuarios de prueba
                </small>
                <div className="d-flex justify-content-center">
                  <ul className="text-start small mb-0">
                    <li>admin@demo.com / 123</li>
                    <li>docente@demo.com / 123</li>
                    <li>alumno@demo.com / 123</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-muted small mt-3 mb-0">
            Esta es una versión de demostración con roles simulados.
          </p>
        </div>
      </div>
    </div>
  );
}
