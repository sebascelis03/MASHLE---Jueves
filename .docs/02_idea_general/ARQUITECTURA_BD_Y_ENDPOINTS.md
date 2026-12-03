# 🗄️ Arquitectura de Base de Datos (5 Tablas) y Catálogo de Endpoints CRUD

**Proyecto:** MASHLE — Calendario Estudiantil Accesible & Usable (FESC 2026-2)  
**Motor de Base de Datos Cloud:** Firebase Cloud Firestore (`mashle-beta777`)  
**Módulo de Endpoints:** `src/services/apiEndpoints.js`  
**Reglas de Seguridad:** `firestore.rules`

---

## 1. 📐 Diagrama Entidad-Relación (MER) de las 5 Tablas

```mermaid
erDiagram
    USUARIOS ||--o{ GRUPOS : "administra (adminId)"
    GRUPOS ||--o{ USUARIOS : "agrupa (grupoId)"
    GRUPOS ||--o{ MATERIAS : "contiene (grupoId)"
    GRUPOS ||--o{ TAREAS : "programa (grupoId)"
    MATERIAS ||--o{ TAREAS : "clasifica (materiaId)"
    USUARIOS ||--o{ TAREAS : "crea (creadorId)"
    USUARIOS ||--o{ PROGRESO_ESTUDIANTES : "registra (userId)"
    TAREAS ||--o{ PROGRESO_ESTUDIANTES : "evalua (taskId)"

    USUARIOS {
        string id PK "Ej: usr-admin-1, usr-user-1"
        string username "Identificador unico de login"
        string nombre "Nombre completo del estudiante"
        string email "Correo electronico"
        string password "Clave de acceso"
        string rol "admin | estudiante"
        string grupoId FK "ID de la comunidad actual (1 grupo max)"
        string descripcionRol "Etiqueta descriptiva"
        string updatedAt "Timestamp ISO"
    }

    GRUPOS {
        string id PK "Ej: grp-fesc-2026"
        string nombre "Nombre de la comunidad escolar"
        string descripcion "Especialidad o curso"
        string codigoInvitacion "Codigo unico para union directa"
        string adminId FK "ID del usuario creador/lider"
        array miembros "Lista de integrantes y sus roles"
        array solicitudesPendientes "Solicitudes por aprobar"
        string updatedAt "Timestamp ISO"
    }

    MATERIAS {
        string id PK "Ej: mat-a11y"
        string grupoId FK "ID de la comunidad propietaria"
        string nombre "Nombre de la asignatura"
        string docente "Nombre del profesor"
        string docenteEmail "Correo del profesor"
        string horarioNotas "Horario y aula"
        string whatsappUrl "Deep link al grupo de WhatsApp"
        string color "Color Hex identificador"
        string updatedAt "Timestamp ISO"
    }

    TAREAS {
        string id PK "Ej: tsk-demo-1"
        string grupoId FK "ID de la comunidad"
        string materiaId FK "ID de la materia asociada"
        string creadorId FK "ID del administrador creador"
        string titulo "Titulo de la actividad"
        string descripcion "Instrucciones de entrega"
        string fechaEntrega "YYYY-MM-DD"
        string horaEntrega "HH:mm"
        string estado "Estado oficial: pendiente | en_progreso | finalizada"
        string prioridad "alta | media | baja"
        string updatedAt "Timestamp ISO"
    }

    PROGRESO_ESTUDIANTES {
        string id PK "Clave compuesta: userId_taskId"
        string userId FK "ID del estudiante"
        string taskId FK "ID de la tarea"
        string estadoPersonal "pendiente | en_progreso | finalizada"
        boolean realizada "true si estadoPersonal == finalizada"
        string notasPersonales "Apuntes privados del estudiante"
        string fechaActualizacion "Timestamp ISO"
    }
```

---

## 2. 🔌 Catálogo de Endpoints del Sistema (`src/services/apiEndpoints.js`)

| Tabla / Recurso | Ruta Lógica (Endpoint) | Método en `apiEndpoints.js` | Descripción Funcional |
| :--- | :--- | :--- | :--- |
| **`usuarios`** | `GET /api/v1/usuarios` | `apiEndpoints.usuarios.getAll()` | Obtiene todos los registros de la colección `usuarios` en Firestore. |
| **`usuarios`** | `GET /api/v1/usuarios/:id` | `apiEndpoints.usuarios.getById(id)` | Consulta un estudiante o administrador específico por su `id`. |
| **`usuarios`** | `PUT /api/v1/usuarios/:id` | `apiEndpoints.usuarios.upsert(user)` | Crea o actualiza los datos de perfil, rol o `grupoId` de un usuario. |
| **`grupos`** | `GET /api/v1/grupos` | `apiEndpoints.grupos.getAll()` | Lista todas las comunidades estudiantiles activas en la tabla `grupos`. |
| **`grupos`** | `PUT /api/v1/grupos/:id` | `apiEndpoints.grupos.upsert(group)` | Crea o actualiza una comunidad, sus miembros, solicitudes y `adminId`. |
| **`grupos`** | `DELETE /api/v1/grupos/:id` | `apiEndpoints.grupos.remove(groupId)` | Elimina un grupo cerrado cuando queda sin integrantes. |
| **`materias`** | `GET /api/v1/grupos/:grupoId/materias` | `apiEndpoints.materias.getByGroup(grupoId)` | Filtra y devuelve las asignaturas y enlaces de WhatsApp de un grupo. |
| **`materias`** | `PUT /api/v1/materias/:id` | `apiEndpoints.materias.upsert(subject)` | Registra o edita una materia escolar y su enlace de WhatsApp. |
| **`materias`** | `DELETE /api/v1/materias/:id` | `apiEndpoints.materias.remove(subjectId)` | Elimina una materia de la colección `materias`. |
| **`tareas`** | `GET /api/v1/grupos/:grupoId/tareas` | `apiEndpoints.tareas.getByGroup(grupoId)` | Obtiene las tareas oficiales programadas para una comunidad. |
| **`tareas`** | `PUT /api/v1/tareas/:id` | `apiEndpoints.tareas.upsert(task)` | Crea o actualiza una tarea oficial (título, fecha, hora, prioridad, estado). |
| **`tareas`** | `DELETE /api/v1/tareas/:id` | `apiEndpoints.tareas.remove(taskId)` | Elimina una tarea oficial de la tabla `tareas`. |
| **`progreso_estudiantes`** | `PUT /api/v1/progreso/:userId/:taskId` | `apiEndpoints.progreso.upsert(userId, taskId, data)` | Guarda el estado Scrum individual (`pendiente`, `en_progreso`, `finalizada`) y notas privadas del estudiante. |
| **Sincronización Batch** | `POST /api/v1/sync/tables` | `apiEndpoints.syncAllTables(payload)` | Ejecuta un `writeBatch` atómico en Firestore que puebla/actualiza las 5 colecciones normalizadas simultáneamente. |
