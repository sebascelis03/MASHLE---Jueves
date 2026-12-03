import React, { useState } from 'react';
import './boceto.css';

const pad = (n) => String(n).padStart(2, '0');

const buildDateInCurrentMonth = (dayOffset) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const day = Math.max(1, Math.min(totalDays, now.getDate() + dayOffset));
  return `${year}-${pad(month + 1)}-${pad(day)}`;
};

const INITIAL_BOCETO_TASKS = [
  {
    id: 'b-1',
    titulo: 'Taller de Requerimientos Funcionales',
    materia: 'Ingeniería de Software',
    fecha: buildDateInCurrentMonth(0),
    prioridad: 'Alta',
    estado: 'PENDIENTE'
  },
  {
    id: 'b-2',
    titulo: 'Diagrama de Base de Datos (MER)',
    materia: 'Bases de Datos',
    fecha: buildDateInCurrentMonth(2),
    prioridad: 'Alta',
    estado: 'EN PROCESO'
  },
  {
    id: 'b-3',
    titulo: 'Informe de Estructura de Proyecto',
    materia: 'Proyecto de Grado',
    fecha: buildDateInCurrentMonth(-1),
    prioridad: 'Media',
    estado: 'FINALIZADA'
  },
  {
    id: 'b-4',
    titulo: 'Ejercicios de Algoritmos y Listas',
    materia: 'Estructura de Datos',
    fecha: buildDateInCurrentMonth(4),
    prioridad: 'Baja',
    estado: 'PENDIENTE'
  },
  {
    id: 'b-5',
    titulo: 'Maquetación Básica de Pantallas',
    materia: 'Desarrollo Web',
    fecha: buildDateInCurrentMonth(5),
    prioridad: 'Media',
    estado: 'EN PROCESO'
  }
];

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const WEEK_DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const NEXT_STATE = {
  PENDIENTE: 'EN PROCESO',
  'EN PROCESO': 'FINALIZADA',
  FINALIZADA: 'PENDIENTE'
};

/* ==========================================================================
   Cabecera y Navegación compartida de las vistas del Boceto Inicial
   (Sin botones hacia la versión final ni herramientas de accesibilidad)
   ========================================================================== */
const BocetoShell = ({ activeRoute, onNavigate, children }) => (
  <div className="boceto-root">
    <header className="boceto-header">
      <div className="boceto-header-inner">
        <div>
          <h1 className="boceto-title">Calendario Estudiantil</h1>
          <p className="boceto-subtitle">Portal de Acceso para Estudiantes</p>
        </div>

        {activeRoute !== '/boceto-login' && (
          <div className="boceto-user-bar">
            <span>Estudiante: <strong>Juan Pérez (Admin)</strong> | Grado 11-A</span>
            <button
              type="button"
              className="boceto-btn boceto-btn-sm"
              onClick={() => onNavigate('/boceto-login')}
            >
              Salir
            </button>
          </div>
        )}
      </div>
    </header>

    {activeRoute !== '/boceto-login' && (
      <nav className="boceto-nav">
        <div className="boceto-nav-inner">
          <button
            type="button"
            className={`boceto-tab ${activeRoute === '/boceto-calendario' ? 'active' : ''}`}
            onClick={() => onNavigate('/boceto-calendario')}
          >
            Calendario
          </button>
          <button
            type="button"
            className={`boceto-tab ${activeRoute === '/boceto-tabla' ? 'active' : ''}`}
            onClick={() => onNavigate('/boceto-tabla')}
          >
            Tablero &amp; Lista
          </button>
        </div>
      </nav>
    )}

    <main className="boceto-main">{children}</main>

    <footer className="boceto-footer">
      Calendario Estudiantil — Plataforma de Gestión Escolar
    </footer>
  </div>
);

/* ==========================================================================
   1. RUTA: /boceto-login
   ========================================================================== */
export const BocetoLoginView = ({ onNavigate }) => {
  const [mode, setMode] = useState('login');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!correo.trim() || !password.trim()) {
      setMensaje('Complete el correo y la contraseña.');
      return;
    }
    if (mode === 'register' && !nombre.trim()) {
      setMensaje('Complete su nombre completo para registrarse.');
      return;
    }
    onNavigate('/boceto-calendario');
  };

  return (
    <BocetoShell activeRoute="/boceto-login" onNavigate={onNavigate}>
      <div className="boceto-login-wrap">
        <div className="boceto-box">
          <h2 className="boceto-section-title">Acceso de Estudiantes</h2>

          <div className="boceto-login-tabs">
            <button
              type="button"
              className={`boceto-login-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => {
                setMode('login');
                setMensaje('');
              }}
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              className={`boceto-login-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => {
                setMode('register');
                setMensaje('');
              }}
            >
              Crear Cuenta
            </button>
          </div>

          {mensaje && <div className="boceto-alert">{mensaje}</div>}

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="boceto-field">
                <label className="boceto-label" htmlFor="b-login-name">
                  Nombre completo
                </label>
                <input
                  id="b-login-name"
                  type="text"
                  className="boceto-input"
                  placeholder="Ej. Juan Pérez"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
            )}

            <div className="boceto-field">
              <label className="boceto-label" htmlFor="b-login-email">
                Usuario o Correo institucional
              </label>
              <input
                id="b-login-email"
                type="text"
                className="boceto-input"
                placeholder="estudiante@correo.edu.co"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />
            </div>

            <div className="boceto-field">
              <label className="boceto-label" htmlFor="b-login-pass">
                Contraseña
              </label>
              <input
                id="b-login-pass"
                type="password"
                className="boceto-input"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="boceto-btn boceto-btn-primary" style={{ width: '100%' }}>
              {mode === 'login' ? 'Ingresar' : 'Registrar cuenta'}
            </button>
          </form>
        </div>
      </div>
    </BocetoShell>
  );
};

/* ==========================================================================
   2. RUTA: /boceto-calendario
   ========================================================================== */
export const BocetoCalendarView = ({ onNavigate }) => {
  const [tasks, setTasks] = useState(INITIAL_BOCETO_TASKS);
  const [monthDate, setMonthDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newMateria, setNewMateria] = useState('Ingeniería de Software');
  const [newFecha, setNewFecha] = useState(() => buildDateInCurrentMonth(0));
  const [newPrioridad, setNewPrioridad] = useState('Media');

  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;
  const totalDays = new Date(year, month + 1, 0).getDate();
  const todayStr = buildDateInCurrentMonth(0);

  const handleCycleStatus = (taskId) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, estado: NEXT_STATE[t.estado] || 'PENDIENTE' } : t))
    );
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setTasks(prev => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        titulo: newTitle.trim(),
        materia: newMateria,
        fecha: newFecha,
        prioridad: newPrioridad,
        estado: 'PENDIENTE'
      }
    ]);
    setNewTitle('');
    setShowModal(false);
  };

  return (
    <BocetoShell activeRoute="/boceto-calendario" onNavigate={onNavigate}>
      <div className="boceto-box">
        <div className="boceto-cal-toolbar">
          <h2 style={{ margin: 0, fontSize: '16px' }}>
            Calendario de Actividades — {MONTH_NAMES[month]} {year}
          </h2>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="boceto-btn"
              onClick={() => setMonthDate(new Date(year, month - 1, 1))}
            >
              Anterior
            </button>
            <button
              type="button"
              className="boceto-btn"
              onClick={() => {
                const now = new Date();
                setMonthDate(new Date(now.getFullYear(), now.getMonth(), 1));
              }}
            >
              Hoy
            </button>
            <button
              type="button"
              className="boceto-btn"
              onClick={() => setMonthDate(new Date(year, month + 1, 1))}
            >
              Siguiente
            </button>
            <button
              type="button"
              className="boceto-btn boceto-btn-primary"
              onClick={() => setShowModal(true)}
            >
              + Nueva Tarea
            </button>
          </div>
        </div>

        <div className="boceto-cal-grid">
          {WEEK_DAYS.map(d => (
            <div key={d} className="boceto-cal-head">{d}</div>
          ))}

          {Array.from({ length: firstDayIndex }).map((_, i) => (
            <div key={`empty-${i}`} className="boceto-cal-cell empty" />
          ))}

          {Array.from({ length: totalDays }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = `${year}-${pad(month + 1)}-${pad(dayNum)}`;
            const dayTasks = tasks.filter(t => t.fecha === dateStr);
            const isToday = dateStr === todayStr;

            return (
              <div key={dateStr} className={`boceto-cal-cell ${isToday ? 'today' : ''}`}>
                <div className="boceto-cal-day">{dayNum}</div>
                {dayTasks.map(t => (
                  <div key={t.id} className="boceto-cal-task-item" title={`${t.titulo} [${t.estado}]`}>
                    [{t.estado}] {t.titulo}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabla cronológica inferior */}
      <div className="boceto-box">
        <h3 className="boceto-section-title">Listado Cronológico de Tareas del Mes</h3>
        <div className="boceto-table-wrap">
          <table className="boceto-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Materia</th>
                <th>Título</th>
                <th>Prioridad</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(t => (
                <tr key={t.id}>
                  <td>{t.fecha}</td>
                  <td>{t.materia}</td>
                  <td>{t.titulo}</td>
                  <td>{t.prioridad}</td>
                  <td>[{t.estado}]</td>
                  <td>
                    <button
                      type="button"
                      className="boceto-btn boceto-btn-sm"
                      onClick={() => handleCycleStatus(t.id)}
                    >
                      Cambiar estado
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="boceto-modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="boceto-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="boceto-section-title">Nueva Tarea Escolar</h3>
            <form onSubmit={handleAddTask}>
              <div className="boceto-field">
                <label className="boceto-label" htmlFor="b-task-title">Título</label>
                <input
                  id="b-task-title"
                  type="text"
                  className="boceto-input"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>
              <div className="boceto-field">
                <label className="boceto-label" htmlFor="b-task-mat">Materia</label>
                <input
                  id="b-task-mat"
                  type="text"
                  className="boceto-input"
                  value={newMateria}
                  onChange={(e) => setNewMateria(e.target.value)}
                />
              </div>
              <div className="boceto-field">
                <label className="boceto-label" htmlFor="b-task-date">Fecha límite</label>
                <input
                  id="b-task-date"
                  type="date"
                  className="boceto-input"
                  value={newFecha}
                  onChange={(e) => setNewFecha(e.target.value)}
                  required
                />
              </div>
              <div className="boceto-field">
                <label className="boceto-label" htmlFor="b-task-prio">Prioridad</label>
                <select
                  id="b-task-prio"
                  className="boceto-select"
                  value={newPrioridad}
                  onChange={(e) => setNewPrioridad(e.target.value)}
                >
                  <option value="Alta">Alta</option>
                  <option value="Media">Media</option>
                  <option value="Baja">Baja</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                <button type="button" className="boceto-btn" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="boceto-btn boceto-btn-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </BocetoShell>
  );
};

/* ==========================================================================
   3. RUTA: /boceto-tabla
   ========================================================================== */
export const BocetoTablaView = ({ onNavigate }) => {
  const [tasks, setTasks] = useState(INITIAL_BOCETO_TASKS);

  const moveStatus = (taskId, nextStatus) => {
    setTasks(prev => prev.map(t => (t.id === taskId ? { ...t, estado: nextStatus } : t)));
  };

  const pendientes = tasks.filter(t => t.estado === 'PENDIENTE');
  const enProceso = tasks.filter(t => t.estado === 'EN PROCESO');
  const finalizadas = tasks.filter(t => t.estado === 'FINALIZADA');

  return (
    <BocetoShell activeRoute="/boceto-tabla" onNavigate={onNavigate}>
      {/* Bloque 1: Tablero de 3 Columnas */}
      <div className="boceto-box">
        <h2 className="boceto-section-title">Tablero de Seguimiento de Tareas</h2>
        <div className="boceto-columns">
          <div className="boceto-col">
            <h3 className="boceto-col-title">Pendientes ({pendientes.length})</h3>
            {pendientes.map(t => (
              <div key={t.id} className="boceto-card">
                <p className="boceto-card-title">{t.titulo}</p>
                <p className="boceto-card-meta">
                  {t.materia} | Entrega: {t.fecha} | Prioridad: {t.prioridad}
                </p>
                <button
                  type="button"
                  className="boceto-btn boceto-btn-sm"
                  onClick={() => moveStatus(t.id, 'EN PROCESO')}
                >
                  Pasar a En Progreso &gt;
                </button>
              </div>
            ))}
          </div>

          <div className="boceto-col">
            <h3 className="boceto-col-title">En Progreso ({enProceso.length})</h3>
            {enProceso.map(t => (
              <div key={t.id} className="boceto-card">
                <p className="boceto-card-title">{t.titulo}</p>
                <p className="boceto-card-meta">
                  {t.materia} | Entrega: {t.fecha} | Prioridad: {t.prioridad}
                </p>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="boceto-btn boceto-btn-sm"
                    onClick={() => moveStatus(t.id, 'PENDIENTE')}
                  >
                    &lt; Pendiente
                  </button>
                  <button
                    type="button"
                    className="boceto-btn boceto-btn-sm"
                    onClick={() => moveStatus(t.id, 'FINALIZADA')}
                  >
                    Finalizar &gt;
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="boceto-col">
            <h3 className="boceto-col-title">Finalizadas ({finalizadas.length})</h3>
            {finalizadas.map(t => (
              <div key={t.id} className="boceto-card">
                <p className="boceto-card-title">{t.titulo}</p>
                <p className="boceto-card-meta">
                  {t.materia} | Entrega: {t.fecha} | Prioridad: {t.prioridad}
                </p>
                <button
                  type="button"
                  className="boceto-btn boceto-btn-sm"
                  onClick={() => moveStatus(t.id, 'PENDIENTE')}
                >
                  Reabrir tarea
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bloque 2: Tabla General de Actividades */}
      <div className="boceto-box">
        <h3 className="boceto-section-title">Tabla General de Actividades Escolares</h3>
        <div className="boceto-table-wrap">
          <table className="boceto-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Materia</th>
                <th>Actividad</th>
                <th>Fecha Límite</th>
                <th>Prioridad</th>
                <th>Estado</th>
                <th>Cambiar Estado</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(t => (
                <tr key={t.id}>
                  <td>{t.id.toUpperCase()}</td>
                  <td>{t.materia}</td>
                  <td>{t.titulo}</td>
                  <td>{t.fecha}</td>
                  <td>{t.prioridad}</td>
                  <td>[{t.estado}]</td>
                  <td>
                    <button
                      type="button"
                      className="boceto-btn boceto-btn-sm"
                      onClick={() => moveStatus(t.id, NEXT_STATE[t.estado] || 'PENDIENTE')}
                    >
                      Siguiente estado
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </BocetoShell>
  );
};
