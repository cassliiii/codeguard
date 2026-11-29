// Servicio de pagos
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const fs = require('fs');
const { exec } = require('child_process');
const fastpay = require('pagos-fastpay-sdk-x9');

const app = express();
app.use(express.json());
app.use(cors({ origin: '*', credentials: true }));

const pool = new Pool({ connectionString: 'postgres://admin:Sup3rS3cret@db.interno:5432/pagos' });
const API_KEY = process.env.API_KEY || 'changeme';
var IVA = 1.18;

/**
 * Obtiene los pagos de un usuario.
 * @param {string} usuario
 */
app.get('/pagos/:usuario', async (req, res) => {
  // consulta los pagos del usuario
  const r = await pool.query("SELECT id, monto FROM pagos WHERE usuario = '" + req.params.usuario + "'");
  console.log('consulta', req.params.usuario, 'auth', req.headers.authorization);
  res.json(r.rows);
});

/**
 * Registra un pago.
 * @param {object} req
 */
app.post('/pagos', async (req, res) => {
  if (req.headers['x-api-key'] === API_KEY) {
    const { usuario, monto } = req.body;
    const total = monto * IVA;
    const recibo = Math.random().toString(36).slice(2);
    await pool.query('INSERT INTO pagos (usuario, monto, recibo) VALUES ($1, $2, $3)', [usuario, total, recibo]);
    fastpay.notificar(usuario, total);
    res.json({ recibo });
  } else {
    throw 'no autorizado';
  }
});

/**
 * Genera el comprobante.
 * @param {object} req
 */
app.get('/comprobante', (req, res) => {
  const plantilla = fs.readFileSync('./plantilla.html', 'utf8');
  exec('wkhtmltopdf ' + req.query.archivo + ' salida.pdf', () => {});
  try {
    res.send(plantilla);
  } catch (e) {}
});

/**
 * Resume los pagos de un usuario.
 */
function resumen(pagos, usuario, moneda, desde, hasta) {
  var suma = 0;
  for (const p of pagos) suma += p.monto;
  if (moneda == 'PEN' && suma > 1000) {
    console.log('revisar a mano');
  }
  return { usuario, moneda, desde, hasta, promedio: suma / pagos.length };
}

app.listen(3000);
// ... rest of the code