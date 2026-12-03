import React from 'react';
import { FocusTrap } from './FocusTrap';
import { X, ShieldCheck, CheckCircle2, Mail } from 'lucide-react';

export const AccessibilityStatementModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <FocusTrap
        role="dialog"
        onClose={onClose}
        ariaLabel="Declaración de Accesibilidad de MASHLE"
      >
        <div
          className="modal-content"
          style={{ maxWidth: '720px', maxHeight: '88vh', overflowY: 'auto' }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.75rem' }}>
            <h2 style={{ fontSize: '1.35rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={22} aria-hidden="true" />
              <span>Declaración de Accesibilidad — MASHLE</span>
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-sm btn-secondary"
              aria-label="Cerrar declaración de accesibilidad (Escape)"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Última actualización: 2 de diciembre de 2026 · Fundación de Estudios Superiores Comfanorte (FESC) — Proyecto 2026-2
          </p>

          <section style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>1. Compromiso de accesibilidad</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              El equipo desarrollador de <strong>MASHLE — Calendario Estudiantil Accesible y Usable (PWA)</strong> se compromete a garantizar la accesibilidad digital de esta aplicación para estudiantes con diversas capacidades visuales, auditivas, motoras y cognitivas, siguiendo las <strong>Pautas de Accesibilidad para el Contenido Web (WCAG 2.1)</strong> del W3C y el marco normativo colombiano de referencia (<strong>Ley 1618 de 2013</strong>, <strong>Resolución 1519 de 2020 del MinTIC</strong> y <strong>NTC 5854</strong>).
            </p>
          </section>

          <section style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>2. Nivel de conformidad objetivo</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Meta de conformidad: <strong>WCAG 2.1 Nivel AA</strong>, con criterios específicos de <strong>Nivel AAA</strong> en el modo de Alto Contraste (contraste ≥ 7:1). El cumplimiento se verifica mediante auditorías automatizadas (Lighthouse, WAVE, axe DevTools), pruebas manuales de teclado, lector de pantalla y pruebas con usuarios.
            </p>
          </section>

          <section style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.45rem' }}>3. Medidas de accesibilidad implementadas</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--status-completed-border)' }} />
                <span><strong style={{ color: 'var(--text-main)' }}>Visual:</strong> Alto contraste AAA, 3 tamaños de fuente (16/18/20px), calibrador de brillo, 4 paletas para daltonismo y triple codificación (color + ícono + borde + texto).</span>
              </li>
              <li style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--status-completed-border)' }} />
                <span><strong style={{ color: 'var(--text-main)' }}>Teclado y foco:</strong> Navegación 100% por teclado, SkipLink, FocusTrap con cierre en Escape, flechas en calendario y pestañas, atajos globales (Alt+N/C/L/M) y foco visible de 3px–4px.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--status-completed-border)' }} />
                <span><strong style={{ color: 'var(--text-main)' }}>Auditiva, multimedia y cognitiva:</strong> Guía multimedia accesible con subtítulos sincronizados y transcripción, síntesis de voz (TTS), alertas visuales (ToastHost), mensajes de error claros y respeto a prefers-reduced-motion.</span>
              </li>
            </ul>
          </section>

          <section style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Mail size={16} aria-hidden="true" />
              <span>4. Contacto y reporte de barreras</span>
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Responsables: <strong>Jhoan Sebastian Celis Pabon, Zharick Acevedo y Andrés Sandoval</strong>. Para reportar cualquier barrera de accesibilidad o solicitar contenido alternativo, abre un reporte en{' '}
              <a
                href="https://github.com/sebascelis03/MASHLE---Jueves/issues"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--border-focus)', textDecoration: 'underline' }}
              >
                el repositorio oficial de MASHLE en GitHub
              </a>{' '}
              (tiempo estimado de respuesta: 5 días hábiles académicos).
            </p>
          </section>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} className="btn btn-primary">
              Cerrar declaración
            </button>
          </div>
        </div>
      </FocusTrap>
    </div>
  );
};
