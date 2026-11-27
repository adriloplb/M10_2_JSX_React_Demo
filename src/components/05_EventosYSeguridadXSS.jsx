
import { useState } from 'react';

export default function EventosYSeguridadXSS() {
  const [historial, setHistorial] = useState([]);
  const [texto, setTexto] = useState('');

  // Registrar únicamente los últimos 5 eventos
  function registrarEvento(descripcion) {
    const nuevoEvento = {
      id: crypto.randomUUID(),
      descripcion: descripcion,
      hora: new Date().toLocaleTimeString()
    };

    setHistorial(anterior =>
      [nuevoEvento, ...anterior].slice(0, 5)
    );
  }

  function cargarPayload(payload, numero) {
    setTexto(payload);
    registrarEvento(`Payload XSS ${numero} cargado`);
  }

  return (
    <section className="card">
      <h2>5. Eventos y Seguridad XSS</h2>

      <p className="subtitle">
        Gestión de eventos y protección frente a código malicioso.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Auditoría de eventos</h3>

          <div className="btn-row">
            <button
              type="button"
              className="btn"
              onClick={() => registrarEvento('Click en el botón')}
            >
              Hacer click
            </button>

            <button
              type="button"
              className="btn"
              onDoubleClick={() => registrarEvento('Doble click')}
            >
              Doble click
            </button>

            <button
              type="button"
              className="btn"
              onMouseEnter={() => registrarEvento('Ratón sobre el botón')}
            >
              Pasa el ratón
            </button>
          </div>

          <h3>Últimos 5 eventos</h3>

          {historial.length === 0 && (
            <p>No hay eventos registrados.</p>
          )}

          <ul className="list">
            {historial.map(evento => (
              <li key={evento.id} className="list-item">
                <span>{evento.descripcion}</span>
                <small>{evento.hora}</small>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn"
            onClick={() => setHistorial([])}
            disabled={historial.length === 0}
          >
            Limpiar historial
          </button>
        </div>

        <div className="box">
          <h3>Banco de pruebas XSS</h3>

          <label htmlFor="texto-xss">
            Introduce texto o código HTML:
          </label>

          <input
            id="texto-xss"
            className="input"
            type="text"
            value={texto}
            onChange={e => setTexto(e.target.value)}
            placeholder="Introduce texto..."
          />

          <h3>Payloads de prueba</h3>

          <div className="btn-row">
            <button
              type="button"
              className="btn"
              onClick={() => cargarPayload(
                '<script>alert("XSS")</script>', 1
              )}
            >
              Cargar payload XSS 1
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => cargarPayload(
                '<img src="error" onerror="alert(1)">', 2
              )}
            >
              Cargar payload XSS 2
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => cargarPayload(
                '<svg onload="alert(1)"></svg>', 3
              )}
            >
              Cargar payload XSS 3
            </button>
          </div>

          <h3>Resultado seguro en JSX</h3>

          <div className="box" style={{ overflowWrap: 'anywhere' }}>
            <p>{texto}</p>
          </div>

          <p style={{ color: '#16a34a' }}>
            React escapa el contenido y lo muestra como texto
            sin ejecutar el código HTML o JavaScript.
          </p>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code:{' '}
        <code className="code-inline">
          src/components/05_EventosYSeguridadXSS.jsx
        </code>
      </p>
    </section>
  );
}
