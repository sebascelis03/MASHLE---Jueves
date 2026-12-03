import React, { useState, useRef } from 'react';
import { FocusTrap } from './FocusTrap';
import { useA11y } from '../../context/A11yContext';
import { X, Volume2, Subtitles, FileText, Play, Square } from 'lucide-react';

const SUBTITLE_CUES = [
  {
    start: 0,
    end: 4,
    chapter: 'Capítulo 1 (00:00 – 00:04)',
    text: 'Bienvenida a MASHLE, Calendario Estudiantil Accesible y Usable (PWA).'
  },
  {
    start: 4,
    end: 8,
    chapter: 'Capítulo 2 (00:04 – 00:08)',
    text: 'Usa Tab, Shift+Tab, Escape, flechas y los atajos Alt+N, Alt+C, Alt+L o Alt+M para navegar 100% sin ratón.'
  },
  {
    start: 8,
    end: 12,
    chapter: 'Capítulo 3 (00:08 – 00:12)',
    text: 'Personaliza el modo Alto Contraste AAA, el tamaño de texto (A, A+, A++) y las paletas de daltonismo desde la barra superior.'
  },
  {
    start: 12,
    end: 16.5,
    chapter: 'Capítulo 4 (00:12 – 00:16)',
    text: 'Cada estado de tarea combina color, ícono, borde y etiqueta textual para no depender nunca de un solo canal visual.'
  }
];

const FULL_TRANSCRIPT = SUBTITLE_CUES.map(c => `${c.chapter}: ${c.text}`).join(' ');

export const MultimediaHelpModal = ({ isOpen, onClose }) => {
  const { speak, stopSpeaking, isSpeechSupported } = useA11y();
  const [currentTime, setCurrentTime] = useState(0);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const audioRef = useRef(null);

  if (!isOpen) return null;

  const activeCue =
    SUBTITLE_CUES.find(c => currentTime >= c.start && currentTime < c.end) ||
    SUBTITLE_CUES[0];

  const handleClose = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSpeaking();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <FocusTrap
        role="dialog"
        onClose={handleClose}
        ariaLabel="Guía multimedia accesible de MASHLE"
      >
        <div
          className="modal-content"
          style={{ maxWidth: '680px', maxHeight: '88vh', overflowY: 'auto' }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.75rem' }}>
            <h2 style={{ fontSize: '1.3rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Volume2 size={22} aria-hidden="true" />
              <span>Guía Multimedia Accesible de MASHLE</span>
            </h2>
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-sm btn-secondary"
              aria-label="Cerrar guía multimedia (Escape)"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Imagen con texto alternativo pertinente (WCAG 1.1.1 / B5) */}
          <figure
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.9rem',
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-normal)',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1rem',
              flexWrap: 'wrap'
            }}
          >
            <img
              src="/pwa-512x512.png"
              alt="Emblema oficial de MASHLE Calendario Estudiantil: birrete académico azul sobre calendario digital simbolizando organización estudiantil inclusiva"
              width="76"
              height="76"
              style={{
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-normal)',
                flexShrink: 0
              }}
            />
            <figcaption style={{ flex: 1, minWidth: '220px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '0.2rem' }}>
                Recorrido guiado de accesibilidad (sin reproducción automática)
              </strong>
              Reproduce la guía sonora con controles nativos, activa subtítulos sincronizados en pantalla o consulta la transcripción textual completa.
            </figcaption>
          </figure>

          {/* Reproductor de audio accesible (WCAG 1.2.1 / 1.2.2 / 1.4.2 / B6) */}
          <div
            style={{
              padding: '1rem',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-normal)',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1rem'
            }}
          >
            <label htmlFor="mashle-audio-guide" className="label" style={{ marginBottom: '0.5rem' }}>
              <span>Audio guía de capítulos de accesibilidad (duración: 16 segundos)</span>
            </label>
            <audio
              id="mashle-audio-guide"
              ref={audioRef}
              controls
              preload="metadata"
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              style={{ width: '100%' }}
              aria-describedby="mashle-live-subtitles"
            >
              <source src="/media/guia-accesibilidad-mashle.wav" type="audio/wav" />
              <track
                kind="subtitles"
                src="/media/guia-accesibilidad-mashle.vtt"
                srcLang="es"
                label="Subtítulos en Español"
                default
              />
              Tu navegador no soporta la reproducción de audio HTML5. Puedes leer la transcripción completa debajo.
            </audio>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
              <button
                type="button"
                className={`btn btn-sm ${showSubtitles ? 'btn-primary' : 'btn-secondary'}`}
                aria-pressed={showSubtitles}
                onClick={() => setShowSubtitles(prev => !prev)}
              >
                <Subtitles size={15} aria-hidden="true" />
                <span>{showSubtitles ? 'Ocultar subtítulos' : 'Mostrar subtítulos'}</span>
              </button>

              {isSpeechSupported && (
                <>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => speak(FULL_TRANSCRIPT, { force: true })}
                  >
                    <Play size={14} aria-hidden="true" />
                    <span>Narrar guía en español (TTS)</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={stopSpeaking}
                  >
                    <Square size={14} aria-hidden="true" />
                    <span>Detener voz</span>
                  </button>
                </>
              )}
            </div>

            {showSubtitles && (
              <div
                id="mashle-live-subtitles"
                role="status"
                aria-live="polite"
                style={{
                  marginTop: '0.85rem',
                  padding: '0.75rem 1rem',
                  backgroundColor: 'var(--bg-app)',
                  borderLeft: '4px solid var(--border-focus)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem'
                }}
              >
                <strong style={{ display: 'block', fontSize: '0.78rem', color: 'var(--border-focus)', marginBottom: '0.2rem' }}>
                  {activeCue.chapter}
                </strong>
                <span>{activeCue.text}</span>
              </div>
            )}
          </div>

          {/* Transcripción completa desplegable (WCAG 1.2.1) */}
          <details
            style={{
              padding: '0.85rem 1rem',
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-normal)',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1rem'
            }}
          >
            <summary
              style={{
                cursor: 'pointer',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <FileText size={16} aria-hidden="true" />
              <span>Ver transcripción textual completa</span>
            </summary>
            <ol style={{ marginTop: '0.75rem', paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {SUBTITLE_CUES.map((cue) => (
                <li key={cue.chapter}>
                  <strong style={{ color: 'var(--text-main)' }}>{cue.chapter}:</strong> {cue.text}
                </li>
              ))}
            </ol>
          </details>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" onClick={handleClose} className="btn btn-primary">
              Entendido
            </button>
          </div>
        </div>
      </FocusTrap>
    </div>
  );
};
