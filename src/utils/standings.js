const PUNTOS_VICTORIA = 3;
const PUNTOS_EMPATE = 1;

function filaVacia(equipo) {
  return { equipo, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, dg: 0, pts: 0 };
}

// Suma el resultado de un partido a la fila de un equipo.
function sumarResultado(fila, golesFavor, golesContra) {
  fila.pj += 1;
  fila.gf += golesFavor;
  fila.gc += golesContra;
  fila.dg = fila.gf - fila.gc;
  if (golesFavor > golesContra) {
    fila.pg += 1;
    fila.pts += PUNTOS_VICTORIA;
  } else if (golesFavor === golesContra) {
    fila.pe += 1;
    fila.pts += PUNTOS_EMPATE;
  } else {
    fila.pp += 1;
  }
}

// Criterio de orden: puntos, diferencia de goles y goles a favor (y nombre como último desempate).
export function compararFilas(a, b) {
  return (
    b.pts - a.pts ||
    b.dg - a.dg ||
    b.gf - a.gf ||
    a.equipo.nombre.localeCompare(b.equipo.nombre, 'es')
  );
}

export function calcularTabla(equipos, partidos) {
  const inicial = Object.fromEntries(equipos.map((e) => [e.id, filaVacia(e)]));

  const filas = partidos.reduce((tabla, p) => {
    sumarResultado(tabla[p.localId], p.golesLocal, p.golesVisitante);
    sumarResultado(tabla[p.visitanteId], p.golesVisitante, p.golesLocal);
    return tabla;
  }, inicial);

  return Object.values(filas).sort(compararFilas);
}
