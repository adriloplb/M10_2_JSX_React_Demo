
import { useState } from 'react';

export default function RenderizadoCondicional() {
  const [notificaciones, setNotificaciones] = useState(3);
  const [sesionIniciada, setSesionIniciada] = useState(false);

  return (
    <section className="card">
      <h2>3. Renderizado condicional</h2>

      <p className="subtitle">
        Mostrar u ocultar elementos según una condición.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Operador ternario</h3>

          <p>
            {sesionIniciada
              ? 'Bienvenido/a al portal'
              : 'No has iniciado sesión'}
          </p>

          <button
            type="button"
            className="btn"
            onClick={() => setSesionIniciada(!sesionIniciada)}
          >
            {sesionIniciada ? 'Cerrar sesión' : 'Iniciar sesión'}
          </button>
        </div>

        <div className="box">
          <h3>Panel de notificaciones</h3>

          <p>Notificaciones pendientes: {notificaciones}</p>

          {/* Corrección de la trampa del 0 */}
          {notificaciones > 0 && (
            <p>
              Tienes {notificaciones} notificaciones pendientes.
            </p>
          )}

          {/* Estado vacío */}
          {notificaciones === 0 && (
            <p role="status">
              Estás al día. No tienes notificaciones pendientes
            </p>
          )}

          <div className="btn-row">
            <button
              type="button"
              className="btn"
              onClick={() => setNotificaciones(n => n + 1)}
            >
              Añadir notificación
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => setNotificaciones(n => Math.max(0, n - 1))}
              disabled={notificaciones === 0}
            >
              Leer notificación
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => setNotificaciones(0)}
              disabled={notificaciones === 0}
            >
              Marcar todas como leídas
            </button>
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code:{' '}
        <code className="code-inline">
          src/components/03_RenderizadoCondicional.jsx
        </code>
      </p>
    </section>
  );
}
