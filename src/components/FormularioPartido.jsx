import { useState } from 'react';
import ResultadoPartido from './ResultadoPartido.jsx';
import { validarPartido } from '../utils/validaciones.js';

export default function FormularioPartido({ equipos, onAgregar }) {
  const [localId, setLocalId] = useState('');
  const [visitanteId, setVisitanteId] = useState('');
  const [golesLocal, setGolesLocal] = useState('');
  const [golesVisitante, setGolesVisitante] = useState('');
  const [errores, setErrores] = useState({});
  const [aviso, setAviso] = useState('');

  const local = equipos.find((e) => e.id === localId);
  const visitante = equipos.find((e) => e.id === visitanteId);

  // Actualiza un campo y quita el error de ese campo mientras la persona corrige.
  const cambiar = (setter, campo) => (evento) => {
    setter(evento.target.value);
    setAviso('');
    setErrores((previos) => {
      const { [campo]: _quitado, ...resto } = previos;
      return resto;
    });
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    const encontrados = validarPartido({ localId, visitanteId, golesLocal, golesVisitante });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) {
      setAviso('');
      return;
    }

    onAgregar({
      localId,
      visitanteId,
      golesLocal: Number(golesLocal),
      golesVisitante: Number(golesVisitante),
    });
    setAviso(`Guardado: ${local.nombre} ${golesLocal} – ${golesVisitante} ${visitante.nombre}.`);
    setLocalId('');
    setVisitanteId('');
    setGolesLocal('');
    setGolesVisitante('');
  };

  return (
    <form className="formulario" onSubmit={manejarEnvio} noValidate>
      <div className="formulario__vista" aria-hidden="true">
        <ResultadoPartido local={local} visitante={visitante} golesLocal={golesLocal} golesVisitante={golesVisitante} />
      </div>

      <div className="formulario__fila">
        <div className="campo">
          <label htmlFor="local">Equipo local</label>
          <select id="local" value={localId} onChange={cambiar(setLocalId, 'localId')} aria-invalid={Boolean(errores.localId)}>
            <option value="">Selecciona…</option>
            {equipos.map((e) => (
              <option key={e.id} value={e.id} disabled={e.id === visitanteId}>
                {e.nombre}
              </option>
            ))}
          </select>
          {errores.localId && <p className="campo__error" role="alert">{errores.localId}</p>}
        </div>

        <div className="campo campo--marcador">
          <label htmlFor="goles-local">Goles local</label>
          <input
            id="goles-local"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={golesLocal}
            onChange={cambiar(setGolesLocal, 'golesLocal')}
            aria-invalid={Boolean(errores.golesLocal)}
          />
          {errores.golesLocal && <p className="campo__error" role="alert">{errores.golesLocal}</p>}
        </div>
      </div>

      <div className="formulario__fila">
        <div className="campo">
          <label htmlFor="visitante">Equipo visitante</label>
          <select
            id="visitante"
            value={visitanteId}
            onChange={cambiar(setVisitanteId, 'visitanteId')}
            aria-invalid={Boolean(errores.visitanteId)}
          >
            <option value="">Selecciona…</option>
            {equipos.map((e) => (
              <option key={e.id} value={e.id} disabled={e.id === localId}>
                {e.nombre}
              </option>
            ))}
          </select>
          {errores.visitanteId && <p className="campo__error" role="alert">{errores.visitanteId}</p>}
        </div>

        <div className="campo campo--marcador">
          <label htmlFor="goles-visitante">Goles visitante</label>
          <input
            id="goles-visitante"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={golesVisitante}
            onChange={cambiar(setGolesVisitante, 'golesVisitante')}
            aria-invalid={Boolean(errores.golesVisitante)}
          />
          {errores.golesVisitante && <p className="campo__error" role="alert">{errores.golesVisitante}</p>}
        </div>
      </div>

      <button type="submit" className="boton boton--primario">Guardar resultado</button>
      <p className="formulario__aviso" role="status">{aviso}</p>
    </form>
  );
}
