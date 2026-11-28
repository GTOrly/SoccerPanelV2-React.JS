import Escudo from './Escudo.jsx';

export default function ListaEquipos({ equipos, tabla }) {
  const filaPorEquipo = Object.fromEntries(tabla.map((fila, i) => [fila.equipo.id, { ...fila, posicion: i + 1 }]));

  return (
    <ul className="equipos">
      {equipos.map((equipo) => {
        const fila = filaPorEquipo[equipo.id];
        return (
          <li key={equipo.id} className="equipo">
            <Escudo equipo={equipo} tamano={52} />
            <div>
              <h3 className="equipo__nombre">{equipo.nombre}</h3>
              <p className="equipo__datos">
                {fila.pj === 0 ? 'Sin partidos' : `${fila.posicion}.º · ${fila.pts} pts · ${fila.pj} PJ`}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
