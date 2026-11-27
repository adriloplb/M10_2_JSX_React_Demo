
export default function ResumenKPIs({ alumnos }) {
  const total = alumnos.length;

  const aprobados = alumnos.filter(
    alumno => alumno.nota >= 5
  ).length;

  const notaMedia = total > 0
    ? alumnos.reduce((suma, alumno) => suma + alumno.nota, 0) / total
    : 0;

  const porcentajeAprobados = total > 0
    ? (aprobados / total) * 100
    : 0;

  const estiloTarjeta = {
    flex: '1 1 150px',
    padding: '1rem',
    border: '1px solid var(--border, #64748b)',
    borderRadius: '10px',
    textAlign: 'center'
  };

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '1rem',
      margin: '1rem 0'
    }}>
      <div style={estiloTarjeta}>
        <h3>Total de alumnos</h3>
        <strong style={{ fontSize: '2rem' }}>
          {total}
        </strong>
      </div>

      <div style={estiloTarjeta}>
        <h3>Nota media</h3>
        <strong style={{ fontSize: '2rem' }}>
          {notaMedia.toFixed(2)}
        </strong>
      </div>

      <div style={estiloTarjeta}>
        <h3>Porcentaje de aprobados</h3>
        <strong style={{
          fontSize: '2rem',
          color: '#16a34a'
        }}>
          {porcentajeAprobados.toFixed(2)}%
        </strong>
      </div>
    </div>
  );
}
