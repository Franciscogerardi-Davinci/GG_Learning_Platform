import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

import CursoDetalle from "./pages/CursoDetalle";
import Cursos from "./pages/Cursos";
import CursosDisponibles from "./pages/CursosDisponibles";
import Home from "./pages/home";
import Login from "./pages/login";
import MisInscripciones from "./pages/MisInscripciones";
import NotFound from "./pages/NotFound";
import PanelDocente from "./pages/PanelDocente";

import PrivateRoute from "./utils/PrivateRoute";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1">
        <Routes>
          {/* PÚBLICAS */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* ADMIN */}
          <Route
            path="/cursos"
            element={
              <PrivateRoute roles={["admin"]}>
                <Cursos />
              </PrivateRoute>
            }
          />

          {/* ALUMNO */}
          <Route
            path="/cursos-disponibles"
            element={
              <PrivateRoute roles={["alumno"]}>
                <CursosDisponibles />
              </PrivateRoute>
            }
          />

          <Route
            path="/mis-inscripciones"
            element={
              <PrivateRoute roles={["alumno"]}>
                <MisInscripciones />
              </PrivateRoute>
            }
          />

          {/* DOCENTE */}
          <Route
            path="/docente/cursos"
            element={
              <PrivateRoute roles={["docente"]}>
                <PanelDocente />
              </PrivateRoute>
            }
          />

          {/* DETALLE DE CURSO */}
          <Route
            path="/curso/:id"
            element={
              <PrivateRoute roles={["admin", "docente", "alumno"]}>
                <CursoDetalle />
              </PrivateRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
