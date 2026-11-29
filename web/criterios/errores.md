# Errores y vulnerabilidades

Fuente única: `knowledge/owasp-top10.md`. Base: OWASP Top 10:2025, CWE, la guía oficial de seguridad de Node.js y el OWASP Node.js Security Cheat Sheet.

## Cuándo un patrón es un hallazgo

Un ERR es hallazgo solo si se cumplen las tres condiciones:

1. El patrón aparece en el código tal como está escrito.
2. No hay en el alcance un control que lo neutralice (validación, guarda, parametrización, manejo de errores).
3. Existe un camino plausible por el que un dato no confiable llegue a ese punto.

Si falla la segunda, no es hallazgo. Si falla solo la tercera, se reporta con confianza Baja. Esto evita falsos positivos como marcar una consulta ya parametrizada.

## Severidad

| Severidad | Criterio en código | Banda CVSS |
| --- | --- | --- |
| Crítica | Explotable de forma remota, sin autenticación, con ejecución de código, toma de cuenta o exfiltración masiva | 9.0 a 10.0 |
| Alta | Explotable con entrada controlada por el usuario y impacto serio | 7.0 a 8.9 |
| Media | Requiere condiciones o tiene impacto limitado | 4.0 a 6.9 |
| Baja | Endurecimiento, sin vía de explotación visible | 0.1 a 3.9 |

La severidad base está en el catálogo. Sube un nivel si el dato proviene de `req.*` sin autenticación y baja uno si la entrada es una constante del servidor. La confianza nunca cambia la severidad.

## Catálogo por categoría

| Categoría OWASP 2025 | IDs | Ejemplos | Fuente |
| --- | --- | --- | --- |
| A05 Inyección | ERR-01 a ERR-05 | SQL por concatenación, NoSQL, `exec` con entrada, `eval`, XSS | <span class="badge of">OF</span> OWASP Top 10:2025 (A05), OWASP Node.js Cheat Sheet, reglas `no-eval` de ESLint |
| A01 Control de acceso | ERR-06 a ERR-12 | Path traversal, SSRF, endpoints sin autenticación, mass assignment, contaminación de prototipo | <span class="badge of">OF</span> OWASP Top 10:2025 (A01), guía de seguridad de Node.js |
| A02, A04, A07 Configuración, criptografía, autenticación | ERR-13 a ERR-21 | Secretos en el código, `Math.random`, hash débil, comparación no constante, JWT, TLS desactivado, CORS permisivo | <span class="badge of">OF</span> OWASP Top 10:2025, OWASP Cheat Sheet, guía de Node.js, Express en producción. <span class="badge es">ES</span> Pearce et al. 2021 para `Math.random` |
| A09 Registro | ERR-22 | Secretos en logs | <span class="badge of">OF</span> OWASP Top 10:2025 (A09), OWASP Cheat Sheet |
| A10 Condiciones excepcionales | ERR-23 a ERR-30 | Promesas sin manejo, `catch` vacío, bloqueo del event loop, ReDoS | <span class="badge of">OF</span> documentación de Node.js (rechazos no manejados), "Don't Block the Event Loop", CWE-396, 252 y 369 en A10 |
| Lógica y datos | ERR-31 a ERR-33 | Dinero con `Number`, división por cero, entrada sin validar | <span class="badge of">OF</span> CWE-369 y OWASP Cheat Sheet (validación). <span class="badge cp">CP</span> ERR-31 |
| A03 Cadena de suministro | ERR-34, ERR-35 | Paquete inexistente, dependencias no declaradas | <span class="badge of">OF</span> guía de Node.js, nodebestpractices. <span class="badge es">ES</span> Spracklen et al. 2024 |
| Fuera de catálogo | ERR-99 | Hallazgo que no encaja; confianza máxima Media | <span class="badge cp">CP</span> |

Etiquetas: <span class="badge of">OF</span> fuente oficial (documentación de OWASP, Node.js, Express, ESLint) · <span class="badge es">ES</span> estudio académico · <span class="badge cp">CP</span> criterio propio. El detalle completo está en [Fuentes y límites](/criterios/fuentes).

## Ejemplos de patrones

::: code-group

```js [ERR-01: SQL por concatenación]
// Hallazgo
const r = await pool.query("SELECT * FROM pagos WHERE usuario = '" + req.params.usuario + "'");

// Correcto
const r = await pool.query('SELECT * FROM pagos WHERE usuario = $1', [req.params.usuario]);
```

```js [ERR-03: comando del sistema]
// Hallazgo
exec('wkhtmltopdf ' + req.query.archivo + ' salida.pdf', () => {});

// Correcto
execFile('wkhtmltopdf', [archivoValidado, 'salida.pdf'], (err) => { if (err) next(err); });
```

```js [ERR-16: comparación no constante]
// Hallazgo
if (req.headers['x-api-key'] === API_KEY) { /* ... */ }

// Correcto
const ok = a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
```

```js [ERR-23: promesa sin manejo]
// Hallazgo (Express 4 no captura el rechazo)
app.get('/pagos', async (req, res) => { res.json(await servicio.listar()); });

// Correcto
app.get('/pagos', async (req, res, next) => {
  try { res.json(await servicio.listar()); } catch (e) { next(e); }
});
```

:::

## Reportes de herramientas

| Herramienta | Uso en CodeGuard |
| --- | --- |
| Semgrep | Cada alerta se confirma contra el código o se descarta con motivo; el informe indica cuántas se recibieron, confirmaron y descartaron |
| ESLint con `eslint-plugin-security` | Pista con muchos falsos positivos; nunca prueba |
| npm audit | Alimenta ERR-35 |

## Nota sobre los CWE

Los mapeos CWE a categorías OWASP confirmados contra la lista 2025 son CWE-798 y CWE-307 en A07, CWE-396, 252 y 369 en A10, CWE-942 en A02 y CWE-532 en A09. Los marcados "aprox." en el catálogo son una clasificación propia y deben contrastarse con la página de cada categoría.