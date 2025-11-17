// Simulamos una "base de datos" en memoria.

/* ======================= CURSOS ======================= */

let cursos = [
  {
    id: 1,
    nombre: "Introducción a las finanzas personales",
    docente: "Docente Juan", 
    fecha: "2025-06-01",
    cupo: 30,
    tipo: "curso",                // curso | workshop | programa
    modalidad: "online",          // online | presencial | mixto
    estado: "publicado",          // publicado | borrador | cerrado
    descripcion:
      "Conceptos básicos de finanzas personales: presupuesto, ahorro, endeudamiento responsable e introducción a la inversión."
  },
  {
    id: 2,
    nombre: "Gestión de riesgos en empresas",
    docente: "Docente Juan",
    fecha: "2025-07-10",
    cupo: 25,
    tipo: "workshop",
    modalidad: "presencial",
    estado: "publicado",
    descripcion:
      "Workshop orientado a identificar, evaluar y mitigar riesgos operativos y financieros en organizaciones."
  },
  {
    id: 3,
    nombre: "Habilidades blandas para equipos de trabajo",
    docente: "Docente Juan",
    fecha: "2025-08-05",
    cupo: 40,
    tipo: "curso",
    modalidad: "mixto",
    estado: "publicado",
    descripcion:
      "Programa enfocado en comunicación efectiva, trabajo en equipo, liderazgo y resolución de conflictos."
  },
];

let nextCursoId = 4;


/* =================== INSCRIPCIONES ==================== */

let inscripciones = [
  
];

let nextInscripcionId = 1;

/* =================== CONTENIDOS ======================= */

let contenidos = [
  {
    id: 1,
    cursoId: 1,
    titulo: "Presentación del programa",
    tipo: "texto",
    descripcion: "Resumen de los temas que se abordarán en el curso de finanzas personales.",
    recurso:
      "Bienvenidos al curso de Introducción a las finanzas personales. En este programa vamos a trabajar sobre presupuesto, ahorro, deudas e inversión básica."
  },
  {
    id: 2,
    cursoId: 1,
    titulo: "Guía básica de presupuesto mensual",
    tipo: "archivo",
    descripcion: "Plantilla de ejemplo para armar un presupuesto personal o familiar.",
    recurso: "Plantilla en formato PDF/Excel (simulada)."
  },
  {
    id: 3,
    cursoId: 2,
    titulo: "Marco general de gestión de riesgos",
    tipo: "texto",
    descripcion: "Introducción a los tipos de riesgos más frecuentes en organizaciones.",
    recurso:
      "Revisión de riesgos operativos, financieros, legales y reputacionales, y su impacto en la continuidad del negocio."
  }
];

let nextContenidoId = 4;


function delay(ms = 200) {
  return new Promise((res) => setTimeout(res, ms));
}

/* =============== FUNCIONES PARA CURSOS ================= */

export async function getCursos() {
  await delay();
  return [...cursos];
}

export async function getCursosPorDocente(docenteNombre) {
  await delay();
  return cursos.filter((c) => c.docente === docenteNombre);
}

export async function createCurso(data) {
  await delay();
  const nuevo = { id: nextCursoId++, ...data };
  cursos.push(nuevo);
  return nuevo;
}

export async function updateCurso(id, data) {
  await delay();
  cursos = cursos.map((c) => (c.id === id ? { ...c, ...data } : c));
  return cursos.find((c) => c.id === id) || null;
}

export async function deleteCurso(id) {
  await delay();
  cursos = cursos.filter((c) => c.id !== id);
  inscripciones = inscripciones.filter((i) => i.cursoId !== id);
  contenidos = contenidos.filter((ct) => ct.cursoId !== id);
  return true;
}

/* =========== FUNCIONES PARA INSCRIPCIONES ============= */

export async function getInscripcionesPorAlumno(email) {
  await delay();
  return inscripciones.filter((i) => i.alumnoEmail === email);
}

export async function getInscripcionesDetalladasPorAlumno(email) {
  await delay();
  return inscripciones
    .filter((i) => i.alumnoEmail === email)
    .map((i) => ({
      ...i,
      curso: cursos.find((c) => c.id === i.cursoId) || null,
    }));
}

export async function getInscriptosPorCurso(cursoId) {
  await delay();
  return inscripciones.filter((i) => i.cursoId === cursoId);
}

export async function inscribirseEnCurso(cursoId, alumnoEmail, alumnoNombre) {
  await delay();

  const curso = cursos.find((c) => c.id === cursoId);
  if (!curso) {
    throw new Error('El curso no existe');
  }

  const yaInscripto = inscripciones.some(
    (i) => i.cursoId === cursoId && i.alumnoEmail === alumnoEmail
  );
  if (yaInscripto) {
    throw new Error('Ya estás inscripto en este curso');
  }

  const nueva = {
    id: nextInscripcionId++,
    cursoId,
    alumnoEmail,
    alumnoNombre,
    fechaInscripcion: new Date().toISOString().slice(0, 10),
  };

  inscripciones.push(nueva);
  return nueva;
}

export async function cancelarInscripcion(id) {
  await delay();
  inscripciones = inscripciones.filter((i) => i.id !== id);
  return true;
}

/* =========== FUNCIONES PARA CONTENIDOS ================= */

export async function getContenidosPorCurso(cursoId) {
  await delay();
  return contenidos.filter((ct) => ct.cursoId === cursoId);
}

export async function createContenido(cursoId, data) {
  await delay();
  const nuevo = {
    id: nextContenidoId++,
    cursoId,
    ...data,
  };
  contenidos.push(nuevo);
  return nuevo;
}

export async function updateContenido(id, data) {
  await delay();
  contenidos = contenidos.map((ct) =>
    ct.id === id ? { ...ct, ...data } : ct
  );
  return contenidos.find((ct) => ct.id === id) || null;
}

export async function deleteContenido(id) {
  await delay();
  contenidos = contenidos.filter((ct) => ct.id !== id);
  return true;
}
