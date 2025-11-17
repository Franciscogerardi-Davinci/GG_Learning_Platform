import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// Usuarios de prueba 
const USERS = [
  { email: "admin@demo.com", password: "123", role: "admin", nombre: "Administrador" },
  { email: "docente@demo.com", password: "123", role: "docente", nombre: "Docente Juan" },
  { email: "alumno@demo.com", password: "123", role: "alumno", nombre: "Alumno Pedro" },
];

const LOCAL_STORAGE_KEY = "gestorCursos_authUser";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false); 


  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setUser(parsed);
      }
    } catch (error) {
      console.error("Error leyendo usuario desde localStorage", error);
    } finally {
      setIsAuthReady(true); 
    }
  }, []);

  function login(email, password) {
    const found = USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      return { ok: false, message: "Credenciales incorrectas" };
    }

    setUser(found);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(found));
    } catch (error) {
      console.error("Error guardando usuario en localStorage", error);
    }

    return { ok: true, user: found };
  }

  function logout() {
    setUser(null);

    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (error) {
      console.error("Error eliminando usuario de localStorage", error);
    }
  }

  const value = {
    user,
    isLogged: !!user,
    role: user?.role || null,
    nombre: user?.nombre || "",
    isAuthReady,       
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
