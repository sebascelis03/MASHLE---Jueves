# 📋 Plan de Implementación #8: Estructuración de Tablas/Colecciones en Base de Datos (Firestore) y Capa de Endpoints CRUD (`apiEndpoints.js`)

**Estado:** Aprobado y en Ejecución  
**Fecha:** 2026-11-26

---

## 1. ¿Qué se hará?
1. **Estructurar 5 Tablas (Colecciones Normalizadas) en Firebase Cloud Firestore (`mashle-beta777`):**
   - `usuarios` (PK: `id`, FK: `grupoId`)
   - `grupos` (PK: `id`, FK: `adminId`)
   - `materias` (PK: `id`, FK: `grupoId`)
   - `tareas` (PK: `id`, FK: `grupoId`, `materiaId`, `creadorId`)
   - `progreso_estudiantes` (PK: `${userId}_${taskId}`, FK: `userId`, `taskId`)
2. **Crear la Capa de Endpoints del Sistema (`src/services/apiEndpoints.js`):**
   - Controladores CRUD estructurados por tabla (`endpoints.usuarios`, `endpoints.grupos`, `endpoints.materias`, `endpoints.tareas`, `endpoints.progreso`, `endpoints.seed`) con soporte híbrido Cloud Firestore + `localStorage`.
   - Sincronización por lotes (`writeBatch`) para que cada registro exista como un documento individual en su propia colección de Firestore.
3. **Configurar Reglas de Base de Datos (`firestore.rules` y `firebase.json`):**
   - Definir las reglas de acceso a las 5 tablas en `firestore.rules` y vincularlas en `firebase.json`.
4. **Documentar el Modelo Entidad-Relación (MER) y Catálogo de Endpoints:**
   - Crear `.docs/02_idea_general/ARQUITECTURA_BD_Y_ENDPOINTS.md` con diagrama `erDiagram` y especificación técnica de cada endpoint.

---

## 2. Paso a Paso de Ejecución
1. Registrar `PLAN_08_TABLAS_BD_Y_ENDPOINTS.md` y actualizar `02_TAREA_ACTIVA.md`.
2. Crear `src/services/apiEndpoints.js`.
3. Actualizar `src/services/firebaseConfig.js` y `src/services/storageService.js`.
4. Crear `firestore.rules` y actualizar `firebase.json`.
5. Crear `.docs/02_idea_general/ARQUITECTURA_BD_Y_ENDPOINTS.md` y actualizar `BITACORA_DECISIONES.md`, `01_TAREAS_REALIZADAS.md`, `02_TAREA_ACTIVA.md` y `REGISTRO_EXPORTACION_ACTUAL.md`.
