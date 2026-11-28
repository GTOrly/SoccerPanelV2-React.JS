import Escudo from './Escudo.jsx';

const COLUMNAS = [
  ['pj', 'PJ', 'Partidos jugados'],
  ['pg', 'PG', 'Partidos ganados'],
  ['pe', 'PE', 'Partidos empatados'],
  ['pp', 'PP', 'Partidos perdidos'],
  ['gf', 'GF', 'Goles a favor'],
  ['gc', 'GC', 'Goles en contra'],
  ['dg', 'DG', 'Diferencia de goles'],
  ['pts', 'Pts', 'Puntos'],
];

const formatoDiferencia = (dg) => (dg > 0 ? `+${dg}` : String(dg));

export default function TablaPosiciones({ filas, hayPartidos, cambio }) {
  // Alterna entre dos animaciones idénticas para que se repita en cambios consecutivos.
  const clasePulso = cambio.version % 2 === 0 ? 'pulso-a' : 'pulso-b';

  return (
    <div>
      {!hayPartidos && (
        <p className="aviso-vacio">Aún no hay partidos registrados, por eso todos los equipos están en cero.</p>
      )}
      <div className="tabla-scroll">
        <table className="tabla">
          <caption className="solo-lectores">Tabla de posiciones del torneo</caption>
          <thead>
            <tr>
              <th scope="col" className="col-pos" title="Posición">#</th>
              <th scope="col" className="col-equipo">Equipo</th>
              {COLUMNAS.map(([clave, sigla, titulo]) => (
                <th key={clave} scope="col" title={titulo} className={clave === 'pts' ? 'col-pts' : undefined}>
                  {sigla}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((fila, indice) => {
              const afectado = cambio.ids.includes(fila.equipo.id);
              return (
                <tr key={fila.equipo.id} className={afectado ? clasePulso : undefined}>
                  <td className="col-pos">{indice + 1}</td>
                  <th scope="row" className="col-equipo">
                    <span className="tabla__equipo">
                      <Escudo equipo={fila.equipo} tamano={22} />
                      {fila.equipo.nombre}
                    </span>
                  </th>
                  <td>{fila.pj}</td>
                  <td>{fila.pg}</td>
                  <td>{fila.pe}</td>
                  <td>{fila.pp}</td>
                  <td>{fila.gf}</td>
                  <td>{fila.gc}</td>
                  <td className={fila.dg > 0 ? 'positivo' : fila.dg < 0 ? 'negativo' : undefined}>
                    {formatoDiferencia(fila.dg)}
                  </td>
                  <td className="col-pts">{fila.pts}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
