
import { useState, useEffect } from 'react';
import ResumenKPIs from './ResumenKPIs';

const EXPEDIENTES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

const CLAVE_STORAGE = 'expedientes';

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? '#38bdf8' : '#334155',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>

        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado
            ? `Aprobado (${alumno.nota})`
            : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map(mod => (
            <span
              key={`${alumno.id}-${mod}`}
              className="code-inline"
            >
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button
          type="button"
          className="btn"
          onClick={() => onSeleccionar(alumno)}
        >
          {seleccionado
            ? 'Expediente seleccionado'
            : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {

  // TICKET 10 - Recuperar datos guardados
  const [expedientes, setExpedientes] = useState(() => {
    try {
      const datos = localStorage.getItem(CLAVE_STORAGE);

      if (datos) {
        const lista = JSON.parse(datos);
        if (Array.isArray(lista)) return lista;
      }

      return EXPEDIENTES;
    } catch {
      return EXPEDIENTES;
    }
  });

  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);

  // TICKET 07 - Búsqueda y ordenación
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');

  // TICKET 08 - Formulario controlado
  const [nombre, setNombre] = useState('');
  const [nota, setNota] = useState('');
  const [modulos, setModulos] = useState('');
  const [error, setError] = useState('');

  // TICKET 10 - Guardar automáticamente
  useEffect(() => {
    if (expedientes === EXPEDIENTES) {
      localStorage.removeItem(CLAVE_STORAGE);
    } else {
      localStorage.setItem(
        CLAVE_STORAGE,
        JSON.stringify(expedientes)
      );
    }
  }, [expedientes]);

  // TICKET 07 - Combinar filtros
  const listaFiltrada = expedientes.filter(alumno => {
    const coincideNombre = alumno.nombre
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());

    const coincideAprobado =
      !soloAprobados || alumno.nota >= 5;

    return coincideNombre && coincideAprobado;
  });

  // TICKET 07 - Ordenar resultados
  listaFiltrada.sort((a, b) => {
    if (orden === 'nota-desc') {
      return b.nota - a.nota;
    }

    if (orden === 'nota-asc') {
      return a.nota - b.nota;
    }

    return a.nombre.localeCompare(b.nombre, 'es');
  });

  // TICKET 08 - Añadir expediente
  function agregarExpediente(e) {
    e.preventDefault();

    const notaNumerica = Number(nota);

    if (!nombre.trim()) {
      setError('Debes introducir el nombre completo.');
      return;
    }

    if (
      nota === '' ||
      !Number.isFinite(notaNumerica) ||
      notaNumerica < 0 ||
      notaNumerica > 10
    ) {
      setError('La nota debe estar entre 0 y 10.');
      return;
    }

    const listaModulos = [...new Set(
      modulos
        .split(',')
        .map(mod => mod.trim().toUpperCase())
        .filter(mod => mod !== '')
    )];

    const nuevoExpediente = {
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      nota: notaNumerica,
      modulos: listaModulos
    };

    setExpedientes(anterior => [
      ...anterior,
      nuevoExpediente
    ]);

    // Limpiar formulario
    setNombre('');
    setNota('');
    setModulos('');
    setError('');

    // Quitar filtros para visualizar el nuevo alumno
    setBusqueda('');
    setSoloAprobados(false);
  }

  // TICKET 10 - Recuperar expedientes originales
  function restablecerDatos() {
    localStorage.removeItem(CLAVE_STORAGE);
    setExpedientes(EXPEDIENTES);
    setSeleccionado(null);
    setBusqueda('');
    setSoloAprobados(false);
    setOrden('nota-desc');
    setNombre('');
    setNota('');
    setModulos('');
    setError('');
  }

  return (
    <section className="card">

      <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>

      <p className="subtitle">
        Gestión de expedientes académicos, estadísticas y
        persistencia de datos.
      </p>

      {/* TICKET 09 - Cuadro de mando */}
      <ResumenKPIs alumnos={listaFiltrada} />

      {/* TICKET 08 - Formulario */}
      <div className="box" style={{ marginBottom: '1rem' }}>

        <h3>Nuevo expediente</h3>

        <form onSubmit={agregarExpediente}>

          <label htmlFor="nombre-alumno">
            Nombre completo:
          </label>

          <input
            id="nombre-alumno"
            type="text"
            className="input"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            placeholder="Nombre y apellidos"
            required
          />

          <label htmlFor="nota-alumno">
            Nota:
          </label>

          <input
            id="nota-alumno"
            type="number"
            className="input"
            min="0"
            max="10"
            step="0.01"
            value={nota}
            onChange={e => setNota(e.target.value)}
            placeholder="Entre 0 y 10"
            required
          />

          <label htmlFor="modulos-alumno">
            Módulos:
          </label>

          <input
            id="modulos-alumno"
            type="text"
            className="input"
            value={modulos}
            onChange={e => setModulos(e.target.value)}
            placeholder="DI, PSP, AD"
          />

          {error && (
            <p role="alert" style={{ color: 'red' }}>
              {error}
            </p>
          )}

          <div className="btn-row">
            <button type="submit" className="btn">
              Añadir expediente
            </button>
          </div>

        </form>
      </div>

      {/* TICKET 07 - Buscador y ordenación */}
      <div className="box" style={{ marginBottom: '1rem' }}>

        <h3>Buscar y ordenar expedientes</h3>

        <label htmlFor="buscar-alumno">
          Buscar por nombre:
        </label>

        <input
          id="buscar-alumno"
          className="input"
          type="text"
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar alumno..."
        />

        <label htmlFor="orden-alumnos">
          Ordenar por:
        </label>

        <select
          id="orden-alumnos"
          className="input"
          value={orden}
          onChange={e => setOrden(e.target.value)}
        >
          <option value="nota-desc">
            Nota (mayor a menor)
          </option>

          <option value="nota-asc">
            Nota (menor a mayor)
          </option>

          <option value="nombre">
            Nombre (A-Z)
          </option>
        </select>

        <div className="btn-row">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados(prev => !prev)}
          >
            {soloAprobados
              ? 'Mostrar todos los alumnos'
              : 'Filtrar solo aprobados (>= 5)'}
          </button>

          <button
            type="button"
            className="btn"
            style={{ backgroundColor: '#b91c1c', color: 'white' }}
            onClick={restablecerDatos}
          >
            Restablecer datos iniciales
          </button>
        </div>

        <p>
          Mostrando {listaFiltrada.length} de {expedientes.length} expedientes
        </p>

        {seleccionado && (
          <span className="pill">
            Seleccionado: {seleccionado.nombre}
          </span>
        )}

      </div>

      {/* TICKET 07 - Estado vacío */}
      {listaFiltrada.length === 0 && (
        <p role="status">
          No se encontraron expedientes con esos criterios
        </p>
      )}

      {/* Listado de expedientes */}
      <div className="grid-2">
        {listaFiltrada.map(alumno => (
          <TarjetaExpediente
            key={alumno.id}
            alumno={alumno}
            seleccionado={seleccionado?.id === alumno.id}
            onSeleccionar={setSeleccionado}
          />
        ))}
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code:{' '}
        <code className="code-inline">
          src/components/06_DemoIntegradora.jsx
        </code>
      </p>

    </section>
  );
}
