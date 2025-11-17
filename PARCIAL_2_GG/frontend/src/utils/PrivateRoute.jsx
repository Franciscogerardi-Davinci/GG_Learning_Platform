import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children, roles }) {
  const { isLogged, role: userRole, isAuthReady } = useAuth();


  if (!isAuthReady) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "40vh" }}>
        <span className="text-muted">Cargando sesión...</span>
      </div>
    );
  }

  if (!isLogged) return <Navigate to="/login" />;

  if (roles && !roles.includes(userRole)) {
    return <Navigate to="/" />;
  }

  return children;
}
