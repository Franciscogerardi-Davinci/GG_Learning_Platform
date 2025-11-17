📘 GG Learning Platform

Sistema de Gestión de Capacitaciones – Grupo GG

📌 Descripción del Proyecto

GG Learning Platform es una plataforma web diseñada para gestionar cursos, capacitaciones, workshops y material educativo dentro de empresas, instituciones de formación, organizaciones financieras o cualquier entidad que requiera estructurar programas de aprendizaje.

El sistema permite organizar capacitaciones, gestionar materiales, administrar roles y facilitar la interacción entre administradores, docentes y alumnos. Fue desarrollado como parte del trabajo práctico de la materia Plataformas de Desarrollo.


Integrantes del Grupo

Grupo GG

Francisco Javier Gerardi

Agustín Germán Gómez


🎯 Objetivo General

Crear una solución moderna, escalable y adaptable a distintos escenarios educativos o corporativos, que permita administrar capacitaciones y sus contenidos de forma centralizada, intuitiva y segura.


🧩 Roles del Sistema

* Administrador

Alta, baja y modificación de cursos.

Gestión del estado del curso (publicado, borrador, cerrado).

Control de cupos, fechas y modalidad.

* Docente / Instructor

Visualización de alumnos inscriptos.

Carga, edición y eliminación de contenidos.

Administración del material formativo del curso.

* Alumno

Visualiza cursos disponibles.

Se inscribe y cancela inscripciones.

Accede al contenido del curso.

Visualiza detalle del curso y material publicado.



Funcionalidades Actuales

- Autenticación y Roles

- Inicio de sesión con persistencia (localStorage).

- Rutas protegidas por rol.

- Gestión de Cursos

- Crear, editar y eliminar cursos.

- Asignar modalidad, tipo, descripción y cupo.

- Filtro y búsqueda de cursos por nombre.

- Vista detallada del curso (/curso/:id).

- Gestión de Inscripciones

- Inscripción de alumnos a cursos disponibles.

- Cancelación de inscripciones.

- Actualización instantánea en pantalla sin recarga.

- Gestión de Contenidos

- Carga, edición y eliminación de contenidos por docente.

- Visualización de contenidos por alumnos.

- Soporte para texto, enlaces y (próximamente) archivos.

- Experiencia de Usuario (UI/UX)

- Home corporativa y genérica (estilo SaaS).

- Toaster de notificaciones globales.

- Modales de confirmación (reemplazo de confirm()).

- Animaciones suaves con CSS.

- Página 404 personalizada.

- Footer corporativo “GG Learning Platform”.



Funcionalidades Planificadas (Roadmap del Producto)

Estas mejoras forman parte del futuro desarrollo del sistema:

 1. Carga de Archivos

Documentos PDF, imágenes, videos, presentaciones, etc.

Acceso inmediato por parte del alumno.

 2. Seguimiento del Progreso del Alumno

Porcentaje de completado del curso.

Seguimiento automático de contenidos vistos.

Historial de actividades.

 3. Evaluaciones y Notas

Múltiple choice, verdadero/falso, preguntas abiertas.

Corrección automática.

Nota final del curso.

 4. Panel del Alumno

Cursos activos y completados.

Evaluaciones pendientes.

Gráficos de progreso.

 5. Panel del Docente Mejorado

Estadísticas de desempeño del curso.

Métricas de inscriptos y aprobados.

Descarga de reportes.

 6. Panel del Administrador

Dashboard general.

Métricas globales del sistema.

 7. Integración con API Real y Base de Datos

Persistencia en BD.

Gestión real de usuarios.

Subida de archivos al servidor.



Tecnologías Utilizadas

React + Vite

React Router DOM

Bootstrap 5 + Bootstrap Icons

Context API para autenticación y toasts

Fake API simulando backend

HTML5 / CSS3

Diseño totalmente responsive

Instrucciones para Ejecutar el Proyecto

1 Instalar dependencias
npm install

2 Correr el servidor de desarrollo
npm run dev

3 Acceder al sistema

Abrir en navegador:

http://localhost:5173/

4 Usuarios de Prueba

Administrador

admin@demo.com / 123


Docente

docente@demo.com / 123


Alumno

alumno@demo.com / 123

Build para Producción

npm run build

Esto genera:

/dist

Conclusión

GG Learning Platform es una solución sólida, moderna y escalable que combina una interfaz cuidada con funcionalidades reales de gestión académica corporativa. Su arquitectura permite evolucionarlo fácilmente hacia un sistema 100% productivo con API y base de datos real.