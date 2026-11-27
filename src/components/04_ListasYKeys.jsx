
import { useState } from 'react';

export default function ListasYKeys() {
  const [modulos, setModulos] = useState([
    { id: 1, codigo: 'DI', nombre: 'Desarrollo de Interfaces' },
    { id: 2, codigo: 'AD', nombre: 'Acceso a Datos' },
    { id: 3, codigo: 'PSP', nombre: 'Programación de Servicios y Procesos' },
    { id: 4, codigo: 'SGE', nombre: 'Sistemas de Gestión Empresarial' }
  ]);

  const [nombre, setNombre] = useState('');
  const [codigo, setCodigo] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [error, setError] = useState('');

  function agregarModulo(e) {
    e.preventDefault();

    const nombreLimpio = nombre.trim();
    const codigoLimpio = codigo.trim();

    if (!nombreLimpio || !codigoLimpio) {
      setError('Debes rellenar todos los campos.');
      return;
    }

    const duplicado = modulos.some(
      modulo => modulo.nombre.toLowerCase() === nombreLimpio.toLowerCase()
    );

    if (duplicado) {
      setError('Ya existe un módulo con ese nombre.');
      return;
    }

    const nuevoModulo = {
      id: crypto.randomUUID(),
      codigo: codigoLimpio.toUpperCase(),
      nombre: nombreLimpio
    };

    setModulos(anterior => [...anterior, nuevoModulo]);
    setNombre('');
    setCodigo('');
    setError('');
  }

  function eliminarModulo(id) {
    setModulos(anterior =>
      anterior.filter(modulo => modulo.id !== id)
    );
  }

  const modulosFiltrados = modulos.filter(modulo =>
    modulo.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()) ||
    modulo.codigo.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <section className="card">
      <h2>4. Listas y Keys</h2>

      <p className="subtitle">
        Catálogo de módulos con búsqueda y control de duplicados.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Añadir módulo</h3>

          <form onSubmit={agregarModulo}>
            <label htmlFor="nombre-modulo">Nombre del módulo:</label>

            <input
              id="nombre-modulo"
              className="input"
              type="text"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
              placeholder="Nombre del módulo"
            />

            <label htmlFor="codigo-modulo">Código:</label>

            <input
              id="codigo-modulo"
              className="input"
              type="text"
              value={codigo}
              onChange={e => setCodigo(e.target.value)}
              placeholder="Ejemplo: DI"
            />

            {error && (
              <p role="alert" style={{ color: 'red' }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn">
              Añadir módulo
            </button>
          </form>
        </div>

        <div className="box">
          <h3>Catálogo de módulos</h3>

          <label htmlFor="buscador-modulos">Buscar módulo:</label>

          <input
            id="buscador-modulos"
            className="input"
            type="text"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre o código..."
          />

          <p>
            Mostrando {modulosFiltrados.length} de {modulos.length} módulos
          </p>

          {modulosFiltrados.length === 0 && (
            <p>No se encontraron módulos.</p>
          )}

          <ul className="list">
            {modulosFiltrados.map(modulo => (
              <li key={modulo.id} className="list-item">
                <span>
                  <strong>{modulo.codigo}</strong> - {modulo.nombre}
                </span>

                <button
                  type="button"
                  className="btn"
                  onClick={() => eliminarModulo(modulo.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code:{' '}
        <code className="code-inline">
          src/components/04_ListasYKeys.jsx
        </code>
      </p>
    </section>
  );
}
