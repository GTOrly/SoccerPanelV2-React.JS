import { useMemo, useRef, useState } from 'react';
import { EQUIPOS } from './data/equipos.js';
import { PARTIDOS_EJEMPLO } from './data/ejemplo.js';
import { calcularTabla } from './utils/standings.js';
import ListaEquipos from './components/ListaEquipos.jsx';
import FormularioPartido from './components/FormularioPartido.jsx';
import HistorialPartidos from './components/HistorialPartidos.jsx';
import TablaPosiciones from './components/TablaPosiciones.jsx';

export default function App() {
  const [equipos] = useState(EQUIPOS);
  const [partidos, setPartidos] = useState([]);
  // Equipos afectados por el último cambio; la tabla los resalta un instante.
  const [cambio, setCambio] = useState({ ids: [], version: 0 });
  const contadorIds = useRef(0);

  // La tabla no se guarda: se deriva de los partidos cada vez que cambian.
  const tabla = useMemo(() => calcularTabla(equipos, partidos), [equipos, partidos]);
  const totalGoles = partidos.reduce((suma, p) => suma + p.golesLocal + p.golesVisitante, 0);

  const nuevoId = () => {
    contadorIds.current += 1;
    return `partido-${contadorIds.current}`;
  };

  const marcarCambio = (ids) => setCambio((previo) => ({ ids, version: previo.version + 1 }));

  const agregarPartido = (datos) => {
    const partido = { id: nuevoId(), ...datos };
    setPartidos((previos) => [...previos, partido]);
    marcarCambio([datos.localId, datos.visitanteId]);
  };

  const eliminarPartido = (id) => {
    const partido = partidos.find((p) => p.id === id);
    setPartidos((previos) => previos.filter((p) => p.id !== id));
    if (partido) marcarCambio([partido.localId, partido.visitanteId]);
  };

  const cargarEjemplo = () => {
    const ejemplos = PARTIDOS_EJEMPLO.map((p) => ({ id: nuevoId(), ...p }));
    setPartidos((previos) => [...previos, ...ejemplos]);
    marcarCambio(equipos.map((e) => e.id));
  };

  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera__contenido">
          <div>
            <h1>Panel de resultados</h1>
            <p className="cabecera__subtitulo">Torneo aficionado de fútbol</p>
          </div>
          <p className="cabecera__cifras" aria-live="polite">
            <span><strong>{partidos.length}</strong> {partidos.length === 1 ? 'partido' : 'partidos'}</span>
            <span><strong>{totalGoles}</strong> {totalGoles === 1 ? 'gol' : 'goles'}</span>
          </p>
        </div>
      </header>

      <main className="contenedor">
        <section className="panel" aria-labelledby="titulo-equipos">
          <h2 id="titulo-equipos">Equipos</h2>
          <ListaEquipos equipos={equipos} tabla={tabla} />
        </section>

        <div className="rejilla">
          <section className="panel rejilla__tabla" aria-labelledby="titulo-tabla">
            <h2 id="titulo-tabla">Tabla de posiciones</h2>
            <TablaPosiciones filas={tabla} hayPartidos={partidos.length > 0} cambio={cambio} />
          </section>

          <div className="rejilla__lateral">
            <section className="panel rejilla__formulario" aria-labelledby="titulo-formulario">
              <h2 id="titulo-formulario">Registrar partido</h2>
              <FormularioPartido equipos={equipos} onAgregar={agregarPartido} />
            </section>

            <section className="panel rejilla__historial" aria-labelledby="titulo-historial">
              <h2 id="titulo-historial">Historial de resultados</h2>
              <HistorialPartidos
                equipos={equipos}
                partidos={partidos}
                onEliminar={eliminarPartido}
                onCargarEjemplo={cargarEjemplo}
              />
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
