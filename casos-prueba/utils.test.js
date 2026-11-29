'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  promedio,
  montoConIgv,
  requiereRevision,
  generarRecibo,
  tokensIguales,
  pagosDeUsuario,
} = require('./utils');

test('promedio de lista vacía es null', () => {
  assert.equal(promedio([]), null);
});

test('promedio normal', () => {
  assert.equal(promedio([10, 20, 30]), 20);
});

test('montoConIgv suma 18 % en céntimos', () => {
  assert.equal(montoConIgv(10000), 11800);
});

test('montoConIgv rechaza valores inválidos', () => {
  assert.throws(() => montoConIgv(-1), RangeError);
  assert.throws(() => montoConIgv(10.5), RangeError);
});

test('requiereRevision en el límite', () => {
  assert.equal(requiereRevision(100000), false);
  assert.equal(requiereRevision(100001), true);
});

test('generarRecibo produce valores distintos', () => {
  assert.notEqual(generarRecibo(), generarRecibo());
});

test('tokensIguales compara en tiempo constante', () => {
  assert.equal(tokensIguales('abc', 'abc'), true);
  assert.equal(tokensIguales('abc', 'abd'), false);
  assert.equal(tokensIguales('abc', 'abcd'), false);
});

test('pagosDeUsuario usa consulta parametrizada', async () => {
  let recibido;
  const db = {
    query(sql, params) {
      recibido = { sql, params };
      return Promise.resolve({ rows: [{ id: 1, monto: 50 }] });
    },
  };
  const filas = await pagosDeUsuario(db, "x' OR '1'='1");
  assert.deepEqual(filas, [{ id: 1, monto: 50 }]);
  assert.match(recibido.sql, /\$1/);
  assert.deepEqual(recibido.params, ["x' OR '1'='1"]);
});