# 📋 Plan de Implementación #10: Unificación del Diseño Original de la Rama `boceto` y Manejo Estricto de Rutas (404)

**Estado:** Aprobado y Ejecutado  
**Fecha:** 2026-12-03

---

## 1. ¿Qué se hará?
1. Restaurar exactamente el diseño visual y funcional original de la rama `boceto` (`src/components/boceto/boceto.css` y `src/components/boceto/BocetoViews.jsx`) incorporando además la vista `/boceto-login` en esa misma estética.
2. Configurar en `src/App.jsx` el enrutamiento estricto:
   - `/` → Aplicativo funcional completo (100% intacto).
   - `/boceto` y `/boceto-calendario` → Diseño original del boceto en la pestaña **Calendario**.
   - `/boceto-tabla` → Diseño original del boceto en la pestaña **Tablero & Lista** (3 columnas + tabla).
   - `/boceto-login` → Portal de acceso en la estética exacta del boceto original.
   - **Cualquier otra ruta inexistente** → Pantalla **404 — Ruta no encontrada** en lugar de renderizar por error el aplicativo principal.
3. Limpiar la carpeta temporal `temp-boceto-ref/` y actualizar `.docs/`.
