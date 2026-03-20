# Explicación del Examen

Aquí te cuento cómo implementé las tareas. Usé Copilot para los puntos más complicados porque me ayudaba a no perder tiempo buscando documentación.

---

## 1. Eliminación con animación y "Deshacer"

Lo primero fue quitar ese `window.confirm()` que era super básico. 

Para la animación de desvanecimiento, agregué un estado `eliminando` que aplica clases de Tailwind (`opacity-0`, `scale-95`) y espera 300ms antes de borrar el paciente.

Para el toast con "Deshacer", Copilot me ayudó a meter un botón dentro del toast usando JSX. Configuré `autoClose: 5000` (5 segundos) y `closeOnClick: false` para que el usuario pueda deshacer después de que desaparezca el toast.

También creé un componente `Modal.jsx` reutilizable para el popup de confirmación.

---

## 2. Exportar PDF

Instalé `jspdf` y `jspdf-autotable`. Copilot me generó la config de la tabla con encabezados, filas alternadas y estilos. Solo ajusté los colores al theme de la app.

Para la fecha en español usé `toLocaleDateString('es-ES')`. Agregué título con color, línea decorativa y pie de página con número de páginas.

El PDF se descarga automáticamente con `doc.save()`.

---

## 3. Sistema de Citas

Creé dos componentes nuevos: `AgendarCita.jsx` y `CalendarioCitas.jsx`.

El formulario tiene:
- Dropdown con los pacientes existentes
- Fecha y hora
- Motivo de consulta
- Duración (15min, 30min, 1hr, etc.)
- Validación de campos obligatorios
- Verificación para evitar citas duplicadas a la misma hora

Para guardar en localStorage, Copilot me sugirió usar lazy initialization (`useState(() => {...})`) para no leer localStorage en cada render.

En el listado de citas, las ordené por fecha usando `sort()` con comparación de fechas.

---

## 4. Pestañas

Al final agregué el sistema de pestañas para que no fuera tan largo el scroll. Hice el componente `Tabs.jsx` reutilizable con iconos y contadores.

---

## Resumen

Copilot me ayudó bastante en:
- La animación de fade-out (clases de Tailwind)
- El toast con botón "Deshacer" (JSX dentro de toast)
- La config de jspdf-autotable
- El ordenamiento de citas por fecha
- El pattern de localStorage con lazy initialization

Las 3 tareas completadas y funcionando.