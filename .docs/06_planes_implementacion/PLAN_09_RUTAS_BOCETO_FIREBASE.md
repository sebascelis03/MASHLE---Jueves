# 📋 Plan de Implementación #9: Rutas Directas de Boceto Inicial (`/boceto-login`, `/boceto-calendario`, `/boceto-tabla`)

**Estado:** Aprobado y Ejecutado  
**Fecha:** 2026-12-03

---

## 1. ¿Qué se hará?
Incorporar 3 vistas de boceto de baja fidelidad accesibles **únicamente por ruta URL directa** (sin botones visibles desde la aplicación final) tanto en local como en Firebase Hosting (`https://mashle-beta777.web.app`):
1. `/boceto-login`: Portal de inicio de sesión y registro en estética básica de construcción inicial.
2. `/boceto-calendario`: Cuadrícula mensual de 7 columnas en líneas de `1px`, tabla cronológica inferior y modal plano de creación de tarea.
3. `/boceto-tabla`: Tablero de 3 columnas monocromáticas (`Pendientes`, `En Progreso`, `Finalizadas`) y tabla tabular de seguimiento con estados en texto plano (`[PENDIENTE]`, `[EN PROCESO]`, `[FINALIZADA]`).
4. Cualquier otra ruta (`/` y el resto): Mantiene exactamente la aplicación final completa actual con accesibilidad WCAG 2.1 AA/AAA, PWA y Firebase Cloud Sync.

---

## 2. Paso a Paso de Ejecución
1. Registrar `PLAN_09_RUTAS_BOCETO_FIREBASE.md` en `.docs/06_planes_implementacion/`.
2. Crear `src/components/boceto/boceto.css` aislando la estética de baja fidelidad del tema oscuro moderno.
3. Crear `src/components/boceto/BocetoViews.jsx` con `BocetoLoginView`, `BocetoCalendarView` y `BocetoTablaView`.
4. Actualizar `src/App.jsx` para enrutar `/boceto-login`, `/boceto-calendario` y `/boceto-tabla` mediante `window.location.pathname`.
5. Actualizar `BITACORA_DECISIONES.md`, `01_TAREAS_REALIZADAS.md`, `02_TAREA_ACTIVA.md` y `REGISTRO_EXPORTACION_ACTUAL.md`.
