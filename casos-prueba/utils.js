'use strict';

const crypto = require('node:crypto');

const IGV_PORCENTAJE = 18;
// Finanzas revisa a mano los pagos mayores a S/ 1 000 (se guarda en céntimos).
const UMBRAL_REVISION_CENTIMOS = 100000;

/**
 * Promedio de una lista de números, o null si está vacía.
 * @param {number[]} valores
 * @returns {number|null}
 */
function promedio(valores) {
  if (!Array.isArray(valores) || valores.length === 0) return null;
  return valores.reduce((acc, v) => acc + v, 0) / valores.length;
}

/**
 * Suma el IGV a un monto en céntimos. Se trabaja con enteros para no
 * arrastrar el error binario de los decimales.
 * @param {number} centimos
 * @returns {number}
 */
function montoConIgv(centimos) {
  if (!Number.isInteger(centimos) || centimos < 0) {
    throw new RangeError('centimos debe ser un entero no negativo');
  }
  return Math.round((centimos * (100 + IGV_PORCENTAJE)) / 100);
}

/**
 * Indica si el monto supera el umbral de revisión manual.
 * @param {number} centimos
 * @returns {boolean}
 */
function requiereRevision(centimos) {
  return centimos > UMBRAL_REVISION_CENTIMOS;
}

/**
 * Genera un identificador de recibo no predecible.
 * @returns {string}
 */
function generarRecibo() {
  return crypto.randomUUID();
}

/**
 * Compara dos tokens en tiempo constante.
 * @param {string} a
 * @param {string} b
 * @returns {boolean}
 */
function tokensIguales(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Lista los pagos (id, monto) de un usuario con una consulta parametrizada.
 * @param {{ query: Function }} db cliente o pool con método query
 * @param {string} usuario
 * @returns {Promise<Array<{id: number, monto: number}>>}
 */
async function pagosDeUsuario(db, usuario) {
  const { rows } = await db.query('SELECT id, monto FROM pagos WHERE usuario = $1', [usuario]);
  return rows;
}

module.exports = {
  promedio,
  montoConIgv,
  requiereRevision,
  generarRecibo,
  tokensIguales,
  pagosDeUsuario,
};