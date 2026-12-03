// ============================================================================
// CAPA DE ENDPOINTS Y CONTROLADORES CRUD DEL SISTEMA (API SERVICE)
// Proyecto: MASHLE — Calendario Estudiantil Accesible & Usable (FESC 2026-2)
// Base de Datos: Firebase Cloud Firestore (mashle-beta777) + Respaldo Local
// ============================================================================

import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  writeBatch,
  query,
  where
} from 'firebase/firestore';
import { getFirestoreDb } from './firebaseConfig';

// Nombres Oficiales de las 5 Tablas (Colecciones Normalizadas) en Firestore
export const DB_TABLES = {
  USUARIOS: 'usuarios',
  GRUPOS: 'grupos',
  MATERIAS: 'materias',
  TAREAS: 'tareas',
  PROGRESO_ESTUDIANTES: 'progreso_estudiantes'
};

// Catálogo descriptivo de rutas/endpoints lógicos del sistema
export const API_ROUTES = {
  USUARIOS: {
    GET_ALL: 'GET /api/v1/usuarios',
    GET_BY_ID: 'GET /api/v1/usuarios/:id',
    CREATE: 'POST /api/v1/usuarios',
    UPDATE: 'PUT /api/v1/usuarios/:id',
    AUTH_LOGIN: 'POST /api/v1/auth/login',
    AUTH_REGISTER: 'POST /api/v1/auth/register'
  },
  GRUPOS: {
    GET_ALL: 'GET /api/v1/grupos',
    GET_BY_ID: 'GET /api/v1/grupos/:id',
    CREATE: 'POST /api/v1/grupos',
    UPDATE: 'PUT /api/v1/grupos/:id',
    DELETE: 'DELETE /api/v1/grupos/:id',
    JOIN_BY_CODE: 'POST /api/v1/grupos/join-by-code',
    REQUEST_ACCESS: 'POST /api/v1/grupos/:id/solicitudes',
    APPROVE_ACCESS: 'PUT /api/v1/grupos/:id/solicitudes/:userId/approve'
  },
  MATERIAS: {
    GET_BY_GROUP: 'GET /api/v1/grupos/:grupoId/materias',
    CREATE: 'POST /api/v1/materias',
    UPDATE: 'PUT /api/v1/materias/:id',
    DELETE: 'DELETE /api/v1/materias/:id'
  },
  TAREAS: {
    GET_BY_GROUP: 'GET /api/v1/grupos/:grupoId/tareas',
    CREATE: 'POST /api/v1/tareas',
    UPDATE: 'PUT /api/v1/tareas/:id',
    UPDATE_STATUS: 'PATCH /api/v1/tareas/:id/estado',
    DELETE: 'DELETE /api/v1/tareas/:id'
  },
  PROGRESO: {
    GET_BY_USER: 'GET /api/v1/progreso/:userId',
    UPSERT_STATUS: 'PUT /api/v1/progreso/:userId/:taskId',
    SAVE_NOTES: 'PATCH /api/v1/progreso/:userId/:taskId/notas'
  }
};

const isOnlineAndReady = () => {
  const db = getFirestoreDb();
  return Boolean(db && (typeof navigator === 'undefined' || navigator.onLine));
};

/* ==========================================================================
   1. ENDPOINTS DE TABLA: `usuarios`
   Esquema: { id, username, nombre, email, password, rol, grupoId, descripcionRol, updatedAt }
   ========================================================================== */
export const usuariosEndpoints = {
  // GET /api/v1/usuarios
  async getAll() {
    if (!isOnlineAndReady()) return [];
    const db = getFirestoreDb();
    const snap = await getDocs(collection(db, DB_TABLES.USUARIOS));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  // GET /api/v1/usuarios/:id
  async getById(userId) {
    if (!isOnlineAndReady() || !userId) return null;
    const db = getFirestoreDb();
    const snap = await getDoc(doc(db, DB_TABLES.USUARIOS, String(userId)));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  // POST /api/v1/usuarios & PUT /api/v1/usuarios/:id
  async upsert(user) {
    if (!isOnlineAndReady() || !user?.id) return { ok: false };
    try {
      const db = getFirestoreDb();
      const record = {
        id: String(user.id),
        username: user.username || '',
        nombre: user.nombre || '',
        email: user.email || '',
        password: user.password || '',
        rol: user.rol || 'estudiante',
        grupoId: user.grupoId || null,
        descripcionRol: user.descripcionRol || 'Estudiante',
        updatedAt: new Date().toISOString()
      };
      await setDoc(doc(db, DB_TABLES.USUARIOS, record.id), record, { merge: true });
      return { ok: true, data: record };
    } catch {
      return { ok: false };
    }
  }
};

/* ==========================================================================
   2. ENDPOINTS DE TABLA: `grupos`
   Esquema: { id, nombre, descripcion, codigoInvitacion, adminId, miembros, solicitudesPendientes, updatedAt }
   ========================================================================== */
export const gruposEndpoints = {
  // GET /api/v1/grupos
  async getAll() {
    if (!isOnlineAndReady()) return [];
    const db = getFirestoreDb();
    const snap = await getDocs(collection(db, DB_TABLES.GRUPOS));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  // POST /api/v1/grupos & PUT /api/v1/grupos/:id
  async upsert(group) {
    if (!isOnlineAndReady() || !group?.id) return { ok: false };
    try {
      const db = getFirestoreDb();
      const record = {
        id: String(group.id),
        nombre: group.nombre || '',
        descripcion: group.descripcion || '',
        codigoInvitacion: group.codigoInvitacion || '',
        adminId: group.adminId || null,
        miembros: Array.isArray(group.miembros) ? group.miembros : [],
        solicitudesPendientes: Array.isArray(group.solicitudesPendientes) ? group.solicitudesPendientes : [],
        updatedAt: new Date().toISOString()
      };
      await setDoc(doc(db, DB_TABLES.GRUPOS, record.id), record, { merge: true });
      return { ok: true, data: record };
    } catch {
      return { ok: false };
    }
  },

  // DELETE /api/v1/grupos/:id
  async remove(groupId) {
    if (!isOnlineAndReady() || !groupId) return { ok: false };
    try {
      const db = getFirestoreDb();
      await deleteDoc(doc(db, DB_TABLES.GRUPOS, String(groupId)));
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
};

/* ==========================================================================
   3. ENDPOINTS DE TABLA: `materias`
   Esquema: { id, grupoId, nombre, docente, docenteEmail, horarioNotas, whatsappUrl, color, updatedAt }
   ========================================================================== */
export const materiasEndpoints = {
  // GET /api/v1/grupos/:grupoId/materias
  async getByGroup(grupoId) {
    if (!isOnlineAndReady()) return [];
    const db = getFirestoreDb();
    const colRef = collection(db, DB_TABLES.MATERIAS);
    const q = grupoId ? query(colRef, where('grupoId', '==', grupoId)) : colRef;
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  // POST /api/v1/materias & PUT /api/v1/materias/:id
  async upsert(subject) {
    if (!isOnlineAndReady() || !subject?.id) return { ok: false };
    try {
      const db = getFirestoreDb();
      const record = {
        id: String(subject.id),
        grupoId: subject.grupoId || null,
        nombre: subject.nombre || '',
        docente: subject.docente || 'Docente Titular',
        docenteEmail: subject.docenteEmail || '',
        horarioNotas: subject.horarioNotas || '',
        whatsappUrl: subject.whatsappUrl || 'https://chat.whatsapp.com/',
        color: subject.color || '#2563eb',
        updatedAt: new Date().toISOString()
      };
      await setDoc(doc(db, DB_TABLES.MATERIAS, record.id), record, { merge: true });
      return { ok: true, data: record };
    } catch {
      return { ok: false };
    }
  },

  // DELETE /api/v1/materias/:id
  async remove(subjectId) {
    if (!isOnlineAndReady() || !subjectId) return { ok: false };
    try {
      const db = getFirestoreDb();
      await deleteDoc(doc(db, DB_TABLES.MATERIAS, String(subjectId)));
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
};

/* ==========================================================================
   4. ENDPOINTS DE TABLA: `tareas`
   Esquema: { id, grupoId, materiaId, creadorId, titulo, descripcion, fechaEntrega, horaEntrega, estado, prioridad, updatedAt }
   ========================================================================== */
export const tareasEndpoints = {
  // GET /api/v1/grupos/:grupoId/tareas
  async getByGroup(grupoId) {
    if (!isOnlineAndReady()) return [];
    const db = getFirestoreDb();
    const colRef = collection(db, DB_TABLES.TAREAS);
    const q = grupoId ? query(colRef, where('grupoId', '==', grupoId)) : colRef;
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  // POST /api/v1/tareas & PUT /api/v1/tareas/:id
  async upsert(task) {
    if (!isOnlineAndReady() || !task?.id) return { ok: false };
    try {
      const db = getFirestoreDb();
      const record = {
        id: String(task.id),
        grupoId: task.grupoId || null,
        materiaId: task.materiaId || '',
        creadorId: task.creadorId || null,
        titulo: task.titulo || '',
        descripcion: task.descripcion || '',
        fechaEntrega: task.fechaEntrega || '',
        horaEntrega: task.horaEntrega || '23:59',
        estado: task.estado || 'pendiente',
        prioridad: task.prioridad || 'media',
        updatedAt: new Date().toISOString()
      };
      await setDoc(doc(db, DB_TABLES.TAREAS, record.id), record, { merge: true });
      return { ok: true, data: record };
    } catch {
      return { ok: false };
    }
  },

  // DELETE /api/v1/tareas/:id
  async remove(taskId) {
    if (!isOnlineAndReady() || !taskId) return { ok: false };
    try {
      const db = getFirestoreDb();
      await deleteDoc(doc(db, DB_TABLES.TAREAS, String(taskId)));
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
};

/* ==========================================================================
   5. ENDPOINTS DE TABLA: `progreso_estudiantes`
   Esquema: { id: `${userId}_${taskId}`, userId, taskId, estadoPersonal, realizada, notasPersonales, fechaActualizacion }
   ========================================================================== */
export const progresoEndpoints = {
  // PUT /api/v1/progreso/:userId/:taskId
  async upsert(userId, taskId, progressEntry) {
    if (!isOnlineAndReady() || !userId || !taskId) return { ok: false };
    try {
      const db = getFirestoreDb();
      const docId = `${userId}_${taskId}`;
      const record = {
        id: docId,
        userId: String(userId),
        taskId: String(taskId),
        estadoPersonal: progressEntry.estadoPersonal || (progressEntry.realizada ? 'finalizada' : 'pendiente'),
        realizada: Boolean(progressEntry.realizada),
        notasPersonales: progressEntry.notasPersonales || '',
        fechaActualizacion: progressEntry.fechaActualizacion || new Date().toISOString()
      };
      await setDoc(doc(db, DB_TABLES.PROGRESO_ESTUDIANTES, docId), record, { merge: true });
      return { ok: true, data: record };
    } catch {
      return { ok: false };
    }
  }
};

/* ==========================================================================
   6. SINCRONIZADOR TRANSACCIONAL POR LOTES (WRITE BATCH) DE LAS 5 TABLAS
   Garantiza que en la consola de Firebase Firestore existan las 5 colecciones
   separadas (`usuarios`, `grupos`, `materias`, `tareas`, `progreso_estudiantes`)
   con cada fila/documento perfectamente estructurado.
   ========================================================================== */
export const syncNormalizedTablesToFirestore = async ({
  users = [],
  groups = [],
  subjects = [],
  tasks = [],
  userProgress = {}
}) => {
  if (!isOnlineAndReady()) return { ok: false, reason: 'offline' };

  try {
    const db = getFirestoreDb();
    const batch = writeBatch(db);
    const nowIso = new Date().toISOString();

    // 1. Tabla `usuarios`
    users.forEach(u => {
      if (!u?.id) return;
      const ref = doc(db, DB_TABLES.USUARIOS, String(u.id));
      batch.set(ref, {
        id: String(u.id),
        username: u.username || '',
        nombre: u.nombre || '',
        email: u.email || '',
        password: u.password || '',
        rol: u.rol || 'estudiante',
        grupoId: u.grupoId || null,
        descripcionRol: u.descripcionRol || 'Estudiante',
        updatedAt: nowIso
      }, { merge: true });
    });

    // 2. Tabla `grupos`
    groups.forEach(g => {
      if (!g?.id) return;
      const ref = doc(db, DB_TABLES.GRUPOS, String(g.id));
      batch.set(ref, {
        id: String(g.id),
        nombre: g.nombre || '',
        descripcion: g.descripcion || '',
        codigoInvitacion: g.codigoInvitacion || '',
        adminId: g.adminId || null,
        miembros: Array.isArray(g.miembros) ? g.miembros : [],
        solicitudesPendientes: Array.isArray(g.solicitudesPendientes) ? g.solicitudesPendientes : [],
        updatedAt: nowIso
      }, { merge: true });
    });

    // 3. Tabla `materias`
    subjects.forEach(s => {
      if (!s?.id) return;
      const ref = doc(db, DB_TABLES.MATERIAS, String(s.id));
      batch.set(ref, {
        id: String(s.id),
        grupoId: s.grupoId || null,
        nombre: s.nombre || '',
        docente: s.docente || 'Docente Titular',
        docenteEmail: s.docenteEmail || '',
        horarioNotas: s.horarioNotas || '',
        whatsappUrl: s.whatsappUrl || 'https://chat.whatsapp.com/',
        color: s.color || '#2563eb',
        updatedAt: nowIso
      }, { merge: true });
    });

    // 4. Tabla `tareas`
    tasks.forEach(t => {
      if (!t?.id) return;
      const ref = doc(db, DB_TABLES.TAREAS, String(t.id));
      batch.set(ref, {
        id: String(t.id),
        grupoId: t.grupoId || null,
        materiaId: t.materiaId || '',
        creadorId: t.creadorId || null,
        titulo: t.titulo || '',
        descripcion: t.descripcion || '',
        fechaEntrega: t.fechaEntrega || '',
        horaEntrega: t.horaEntrega || '23:59',
        estado: t.estado || 'pendiente',
        prioridad: t.prioridad || 'media',
        updatedAt: nowIso
      }, { merge: true });
    });

    // 5. Tabla `progreso_estudiantes`
    Object.entries(userProgress || {}).forEach(([compositeKey, entry]) => {
      if (!compositeKey || !entry) return;
      const [userId, taskId] = compositeKey.split('_');
      if (!userId || !taskId) return;
      const ref = doc(db, DB_TABLES.PROGRESO_ESTUDIANTES, compositeKey);
      batch.set(ref, {
        id: compositeKey,
        userId,
        taskId,
        estadoPersonal: entry.estadoPersonal || (entry.realizada ? 'finalizada' : 'pendiente'),
        realizada: Boolean(entry.realizada),
        notasPersonales: entry.notasPersonales || '',
        fechaActualizacion: entry.fechaActualizacion || nowIso
      }, { merge: true });
    });

    await batch.commit();
    return { ok: true };
  } catch {
    return { ok: false, reason: 'error' };
  }
};

export const apiEndpoints = {
  routes: API_ROUTES,
  tables: DB_TABLES,
  usuarios: usuariosEndpoints,
  grupos: gruposEndpoints,
  materias: materiasEndpoints,
  tareas: tareasEndpoints,
  progreso: progresoEndpoints,
  syncAllTables: syncNormalizedTablesToFirestore
};
