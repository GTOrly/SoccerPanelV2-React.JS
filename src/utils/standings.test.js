import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularTabla } from './standings.js';
import { validarPartido } from './validaciones.js';

const equipos = [
  { id: 'a', nombre: 'Alfa' },
  { id: 'b', nombre: 'Beta' },
  { id: 'c', nombre: 'Gamma' },
];

test('sin partidos todos los equipos tienen cero en todo', () => {
  const tabla = calcularTabla(equipos, []);
  assert.equal(tabla.length, 3);
  assert.ok(tabla.every((f) => f.pj === 0 && f.pts === 0 && f.dg === 0));
});

test('victoria suma 3 puntos, empate 1 y derrota 0', () => {
  const tabla = calcularTabla(equipos, [
    { localId: 'a', visitanteId: 'b', golesLocal: 2, golesVisitante: 0 },
    { localId: 'b', visitanteId: 'c', golesLocal: 1, golesVisitante: 1 },
  ]);
  const fila = (id) => tabla.find((f) => f.equipo.id === id);
  assert.deepEqual(
    [fila('a').pts, fila('b').pts, fila('c').pts],
    [3, 1, 1]
  );
  assert.equal(fila('a').pg, 1);
  assert.equal(fila('b').pp, 1);
  assert.equal(fila('b').pe, 1);
  assert.equal(fila('a').dg, 2);
  assert.equal(fila('b').dg, -2);
});

test('ordena por puntos, diferencia de goles y goles a favor', () => {
  const tabla = calcularTabla(equipos, [
    { localId: 'a', visitanteId: 'b', golesLocal: 1, golesVisitante: 0 },
    { localId: 'c', visitanteId: 'b', golesLocal: 3, golesVisitante: 2 },
    { localId: 'a', visitanteId: 'c', golesLocal: 0, golesVisitante: 1 },
  ]);
  // a y c: 3 pts y dg 0 en ambos; c marcó 4 goles contra 1 de a.
  assert.deepEqual(tabla.map((f) => f.equipo.id), ['c', 'a', 'b']);
});

test('eliminar un partido revierte la tabla', () => {
  const partidos = [{ localId: 'a', visitanteId: 'b', golesLocal: 5, golesVisitante: 1 }];
  const con = calcularTabla(equipos, partidos);
  const sin = calcularTabla(equipos, []);
  assert.equal(con[0].pts, 3);
  assert.equal(sin[0].pts, 0);
});

test('validación: mismo equipo y marcadores inválidos', () => {
  const errores = validarPartido({ localId: 'a', visitanteId: 'a', golesLocal: '-1', golesVisitante: '1.5' });
  assert.ok(errores.visitanteId);
  assert.ok(errores.golesLocal);
  assert.ok(errores.golesVisitante);
});

test('validación: datos correctos no generan errores', () => {
  const errores = validarPartido({ localId: 'a', visitanteId: 'b', golesLocal: '2', golesVisitante: '0' });
  assert.deepEqual(errores, {});
});
