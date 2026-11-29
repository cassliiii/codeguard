# Estándares de la empresa (plantilla JavaScript / Node.js backend)

Versión 2.0 · 2026-11-29 · Plantilla editable. Los valores son por defecto, derivados de las fuentes citadas, y la organización debe reemplazarlos por los suyos.

Reglas de uso:
- Si un EST define un umbral, prevalece sobre el valor por defecto de `clean-code.md`.
- Ningún EST puede relajar un ERR de seguridad de `owasp-top10.md`.
- Un incumplimiento se reporta como mala práctica con severidad Baja, o Media donde se indica. Si un EST dice "[EDITAR]", el agente usa el valor por defecto e informa que es un valor por defecto.
- Etiquetas: **[OF]** fuente oficial · **[CP]** criterio propio.

| ID | Estándar | Valor por defecto | Sev. si se incumple | Origen |
| --- | --- | --- | --- | --- |
| EST-01 | Versión de Node.js | LTS activa, declarada en `engines` de `package.json` [EDITAR] | Media | [OF] política de releases de Node |
| EST-02 | Sistema de módulos | ESM (`"type": "module"`) en código nuevo [EDITAR] | Baja | [CP] |
| EST-03 | Tipado | TypeScript en modo estricto o JSDoc con `checkJs` [EDITAR] | Baja | [CP] |
| EST-04 | Linter | ESLint con la configuración recomendada ejecutándose en CI | Media | [OF] ESLint |
| EST-05 | Formato | Prettier (o Biome) con configuración versionada | Baja | [CP] |
| EST-06 | Framework HTTP | El definido por el equipo (Express, Fastify, Nest) [EDITAR] | Baja | [CP] |
| EST-07 | Validación de entrada | Esquema en el borde (zod, joi o ajv) para `body`, `query` y `params` | Media | [OF] OWASP Cheat Sheet |
| EST-08 | Logging | Logger estructurado con niveles (pino o winston); sin datos sensibles | Media | [OF] nodebestpractices |
| EST-09 | Secretos | Variables de entorno o gestor de secretos; nunca en el repo | Alta (ERR-13) | [OF] OWASP |
| EST-10 | Configuración | Un único módulo que lee y valida `process.env` al arrancar | Media | [OF] nodebestpractices |
| EST-11 | Manejo de errores | Manejador central y clases de error propias que extienden `Error` | Media | [OF] nodebestpractices |
| EST-12 | Pruebas | Cobertura mínima 70 % en lógica de negocio [EDITAR]; framework: `node:test`, Vitest o Jest | Media | [CP] valor inicial |
| EST-13 | Dependencias | Lockfile versionado, instalación con `npm ci`, sin `*` ni `latest` | Media | [OF] nodebestpractices |
| EST-14 | Auditoría de dependencias | `npm audit` en CI, falla ante vulnerabilidades altas o críticas [EDITAR] | Media | [CP] |
| EST-15 | Complejidad | Cognitiva máx. 15 y ciclomática máx. 20 | Media | [OF] Biome / ESLint |
| EST-16 | Tamaño de función y archivo | Función máx. 50 líneas, archivo máx. 300 | Baja | [OF] ESLint |
| EST-17 | Estructura de proyecto | Carpetas por componente de dominio, con capas (ruta, servicio, acceso a datos) | Baja | [OF] nodebestpractices |
| EST-18 | Commits | Mensajes descriptivos; convención acordada (por ejemplo Conventional Commits) [EDITAR] | Baja | [CP] |
| EST-19 | Pull requests | Revisión humana obligatoria antes de integrar a la rama principal | Media | [CP] |
| EST-20 | Tamaño de PR | Hasta 400 líneas cambiadas por PR [EDITAR] | Baja | [CP] |
| EST-21 | Documentación | README con arranque, variables de entorno y pruebas; JSDoc en funciones públicas | Baja | [CP] |
| EST-22 | Producción | `NODE_ENV=production`, `helmet`, timeouts de servidor y cierre ordenado del proceso | Media | [OF] Express production best practices |
| EST-23 | Declaración de uso de IA | El PR indica si hubo código generado con IA, o el commit lleva el trailer `Co-authored-by` del asistente [EDITAR] | Baja | [CP]; los trailers los generan Copilot y Aider según su documentación |
| EST-24 | Revisión del código generado con IA | Todo código generado se revisa y se prueba como si lo hubiera escrito un tercero: verificar paquetes, APIs y seguridad | Media | [CP]; motivado por [ES] Spracklen 2024 y Pearce 2021 |