
import { useState } from 'react';

const formatearEuros = (cantidad) => `${cantidad.toFixed(2)} €`;

export default function ExpresionesYEstilos() {
  const [precioBase, setPrecioBase] = useState(100);
  const [colorDestacado, setColorDestacado] = useState('#38bdf8');
  const [iva, setIva] = useState(0.21);
  const [descuento, setDescuento] = useState(0);

  // Cálculos de la calculadora fiscal
  const importeDescontado = precioBase * descuento / 100;
  const baseImponible = precioBase - importeDescontado;
  const cuotaIVA = baseImponible * iva;
  const totalFinal = baseImponible + cuotaIVA;

  const estiloTarjetaDinamica = {
    backgroundColor: '#0f172a',
    border: `2px solid ${colorDestacado}`,
    borderRadius: '10px',
    padding: '1rem',
    transition: 'border-color 0.2s ease'
  };

  return (
    <section className="card">
      <h2>2. Expresiones JavaScript y Estilos en Línea</h2>
      <p className="subtitle">
        Las llaves son una ventana directa a JavaScript dentro del marcado JSX.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Calculadora fiscal</h3>

          <label htmlFor="precio-input">Precio base (€):</label>
          <input
            id="precio-input"
            type="number"
            className="input"
            min="0"
            value={precioBase}
            onChange={(e) => setPrecioBase(
              Math.max(0, Number(e.target.value) || 0)
            )}
          />

          <label htmlFor="iva-input">Tipo de IVA:</label>
          <select
            id="iva-input"
            className="input"
            value={iva}
            onChange={(e) => setIva(Number(e.target.value))}
          >
            <option value={0.21}>General (21%)</option>
            <option value={0.10}>Reducido (10%)</option>
            <option value={0.04}>Superreducido (4%)</option>
          </select>

          <label htmlFor="descuento-input">Descuento (%):</label>
          <input
            id="descuento-input"
            type="number"
            className="input"
            min="0"
            max="50"
            value={descuento}
            onChange={(e) => setDescuento(
              Math.min(50, Math.max(0, Number(e.target.value) || 0))
            )}
          />

          <ul className="list">
            <li className="list-item">
              <span>Precio Base:</span>
              <strong>{formatearEuros(precioBase)}</strong>
            </li>

            <li className="list-item">
              <span>Importe Descontado:</span>
              <strong>{formatearEuros(importeDescontado)}</strong>
            </li>

            <li className="list-item">
              <span>Base Imponible:</span>
              <strong>{formatearEuros(baseImponible)}</strong>
            </li>

            <li className="list-item">
              <span>Cuota de IVA:</span>
              <strong>{formatearEuros(cuotaIVA)}</strong>
            </li>

            <li className="list-item">
              <span>Total Final:</span>
              <strong style={{
                color: descuento > 0 ? '#16a34a' : 'inherit'
              }}>
                {formatearEuros(totalFinal)}
              </strong>
            </li>
          </ul>
        </div>

        <div style={estiloTarjetaDinamica}>
          <h3 style={{ color: colorDestacado, marginTop: 0 }}>
            Estilos en línea
          </h3>

          <p style={{ fontSize: '0.92rem', color: '#cbd5e1' }}>
            El borde y el título de este recuadro se calculan
            dinámicamente desde un objeto JavaScript.
          </p>

          <div className="btn-row">
            <button
              type="button"
              className="btn"
              onClick={() => setColorDestacado('#38bdf8')}
            >
              Azul Cyan
            </button>

            <button
              type="button"
              className="btn"
              style={{ backgroundColor: '#059669' }}
              onClick={() => setColorDestacado('#10b981')}
            >
              Verde Esmeralda
            </button>

            <button
              type="button"
              className="btn"
              style={{ backgroundColor: '#d97706' }}
              onClick={() => setColorDestacado('#f59e0b')}
            >
              Ámbar
            </button>
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code:{' '}
        <code className="code-inline">
          src/components/02_ExpresionesYEstilos.jsx
        </code>
      </p>
    </section>
  );
}
