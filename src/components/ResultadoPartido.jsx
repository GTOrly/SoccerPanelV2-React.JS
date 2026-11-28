import Escudo from './Escudo.jsx';

// Muestra un partido: escudo y nombre de cada equipo con el marcador en el centro.
// Si falta un equipo o un marcador se dibujan marcadores de posición (vista previa del formulario).
export default function ResultadoPartido({ local, visitante, golesLocal, golesVisitante, tamano = 48 }) {
  const mostrar = (goles) => (goles === '' || goles === undefined ? '–' : goles);

  return (
    <div className="resultado">
      <div className="resultado__equipo">
        <Escudo equipo={local} tamano={tamano} />
        <span className="resultado__nombre">{local ? local.nombre : 'Local'}</span>
      </div>
      <div className="resultado__marcador" aria-label={`Marcador ${mostrar(golesLocal)} a ${mostrar(golesVisitante)}`}>
        <span>{mostrar(golesLocal)}</span>
        <span className="resultado__separador" aria-hidden="true">:</span>
        <span>{mostrar(golesVisitante)}</span>
      </div>
      <div className="resultado__equipo resultado__equipo--visitante">
        <Escudo equipo={visitante} tamano={tamano} />
        <span className="resultado__nombre">{visitante ? visitante.nombre : 'Visitante'}</span>
      </div>
    </div>
  );
}
