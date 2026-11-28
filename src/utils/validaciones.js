const MAX_GOLES = 99;

// Devuelve un mensaje de error si el valor no es un entero no negativo, o null si es válido.
function errorDeMarcador(valor) {
  const texto = String(valor).trim();
  if (texto === '') return 'Ingresa los goles.';
  const numero = Number(texto);
  if (Number.isNaN(numero)) return 'Debe ser un número.';
  if (!Number.isInteger(numero)) return 'Debe ser un número entero.';
  if (numero < 0) return 'No puede ser negativo.';
  if (numero > MAX_GOLES) return `Máximo ${MAX_GOLES} goles.`;
  return null;
}

// Valida el formulario de partido. Devuelve un objeto con un mensaje por campo con error.
export function validarPartido({ localId, visitanteId, golesLocal, golesVisitante }) {
  const errores = {};

  if (!localId) errores.localId = 'Elige el equipo local.';
  if (!visitanteId) errores.visitanteId = 'Elige el equipo visitante.';
  if (localId && visitanteId && localId === visitanteId) {
    errores.visitanteId = 'El visitante debe ser distinto del local.';
  }

  const errorLocal = errorDeMarcador(golesLocal);
  if (errorLocal) errores.golesLocal = errorLocal;
  const errorVisitante = errorDeMarcador(golesVisitante);
  if (errorVisitante) errores.golesVisitante = errorVisitante;

  return errores;
}
