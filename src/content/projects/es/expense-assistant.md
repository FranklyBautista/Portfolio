---
title: Asistente de gastos multimoneda
tagline: Registra gastos en lenguaje natural por Telegram, en bolívares, pesos colombianos, dólares o USDT, y míralo todo en un panel web y una app Android.
order: 1
status: live
stack: [Python, FastAPI, aiogram, PostgreSQL (Supabase), Gemini, Next.js, Expo, Docker]
links:
  repo: https://github.com/FranklyBautista/asistente-gastos-multimoneda
  demo: https://asistente-gastos-multimoneda.vercel.app/descargar
---

<!-- TODO: agregar links.video en el frontmatter cuando grabes el video de demo (el guion está en docs/DEMO.md). -->

## Problema

Viviendo en Venezuela, manejo cuatro monedas a la vez: bolívares, pesos colombianos, dólares y USDT, con tasas que cambian todos los días. Con apps de una sola moneda, cada registro es una conversión a mano.

## Usuarios

Lo construí primero para mí, porque vivo con esas cuatro monedas. Cualquiera puede probarlo desde la página pública con una cuenta demo de un clic, sin instalar nada.

## Solución

Un bot de Telegram que entiende mensajes como «pagué 70 bs de pasaje» o «cambié 50 usdt a bs a 985», guarda cada movimiento en su moneda original con la tasa del momento, responde preguntas sobre tus gastos y envía un resumen semanal. Un panel web en Next.js y una app Android (Expo) muestran saldos, movimientos, gráficas y deudas.

## Arquitectura

- **Bot:** aiogram detrás de un webhook de FastAPI, en Docker. Capas `chat` → `services` → `extraction`, `rates`, `db` → `llm` → `domain`; `import-linter` verifica el sentido de las importaciones en el CI.
- **Datos:** PostgreSQL en Supabase, con migraciones, pruebas pgTAP y seguridad a nivel de filas para los clientes web y móvil.
- **Tasas:** un cliente por fuente, refrescadas cada hora con APScheduler y guardadas con su historial.
- **Clientes:** web en Vercel y APK de Android, ambos leyendo por vistas y RPC bajo RLS.

## Decisiones clave y compromisos

- **Moneda original más una foto de la tasa** en cada movimiento, en vez de convertir todo a dólares: el historial sigue siendo cierto aunque la tasa cambie.
- **El LLM extrae, el código calcula.** Gemini devuelve un esquema JSON validado; los totales salen de SQL fijo y plantillas, así que ninguna cifra puede inventarse.
- **Preguntar en vez de adivinar:** si la moneda no está clara (por ejemplo `$`, que puede ser dólares o pesos), el bot pregunta con botones.
- Cada decisión importante queda escrita como ADR en `docs/decisions/`.

## Retos

- **Fuentes de tasas que fallan:** se usa la última tasa guardada y se marca como vieja a las seis horas, con una cadena de fuentes de respaldo y un filtro que rechaza saltos de más del 25 %.
- **Reintentos de Telegram y mensajes rápidos:** una tabla de idempotencia y un lock por usuario evitan que una corrección se adelante al registro que corrige.

## Cómo usé la IA

<!-- TODO (con tus palabras): qué delegaste a Claude Code, qué revisaste y qué corregiste. Menciona el set de evaluación y los ADR como prueba de tu criterio. -->

## Resultados

- Set de evaluación de 73 frases: 95,8 % de aciertos exactos en la primera medición con Gemini, y todas las monedas dudosas preguntadas (14 de 14).
- Respaldos nocturnos con restauración probada y una alerta de salud si las tasas dejan de llegar.

## Qué sigue

<!-- TODO: por ejemplo, la migración del bot de Railway a un VPS. -->
