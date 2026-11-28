import { useState } from 'react';
import ResultadoPartido from './ResultadoPartido.jsx';

export default function HistorialPartidos({ equipos, partidos, onEliminar, onCargarEjemplo }) {
  const [filtro, setFiltro] = useState('todos');

  const equipoPorId = Object.fromEntries(equipos.map((e) => [e.id, e]));

  const visibles = partidos
    .filter((p) => filtro === 'todos' || p.localId === filtro || p.visitanteId === filtro)
    .reverse(); // filter() devuelve una copia: se puede invertir sin tocar el estado

  const filtroNombre = equipoPorId[filtro]?.nombre;

  return (
    <div>
      <div className="campo campo--filtro">
        <label htmlFor="filtro-equipo">Filtrar por equipo</label>
        <select id="filtro-equipo" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="todos">Todos los equipos</option>
          {equipos.map((e) => (
            <option key={e.id} value={e.id}>
              {e.nombre}
            </option>
          ))}
        </select>
      </div>

      {partidos.length === 0 ? (
        <div className="vacio">
          <p>Todavía no hay partidos registrados.</p>
          <p className="vacio__detalle">Guarda el primero desde el formulario y la tabla se actualizará sola.</p>
          <button type="button" className="boton boton--secundario" onClick={onCargarEjemplo}>
            Cargar partidos de ejemplo
          </button>
        </div>
      ) : visibles.length === 0 ? (
        <div className="vacio">
          <p>{filtroNombre} aún no tiene partidos registrados.</p>
          <button type="button" className="boton boton--secundario" onClick={() => setFiltro('todos')}>
            Ver todos los partidos
          </button>
        </div>
      ) : (
        <>
          <p className="historial__conteo" role="status">
            {visibles.length} de {partidos.length} {partidos.length === 1 ? 'partido' : 'partidos'}
          </p>
          <ul className="historial">
            {visibles.map((p) => {
              const local = equipoPorId[p.localId];
              const visitante = equipoPorId[p.visitanteId];
              return (
                <li key={p.id} className="historial__item">
                  <ResultadoPartido
                    local={local}
                    visitante={visitante}
                    golesLocal={p.golesLocal}
                    golesVisitante={p.golesVisitante}
                    tamano={36}
                  />
                  <button
                    type="button"
                    className="boton boton--peligro"
                    onClick={() => onEliminar(p.id)}
                    aria-label={`Eliminar resultado de ${local.nombre} contra ${visitante.nombre}`}
                  >
                    Eliminar
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
