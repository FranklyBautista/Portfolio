---
title: Puntos 29GYM
tagline: App de escritorio de puntos de fidelidad para un gimnasio local, usada todos los días en recepción.
order: 2
status: production
stack: [Electron, React, TypeScript, SQLite]
---

<!-- TODO: antes de publicar, pide permiso al dueño para nombrar el gimnasio y mostrar capturas. Todas las capturas y el video deben usar una base de demo con nombres y cédulas inventadas. -->

## Problema

El gimnasio llevaba los puntos de fidelidad de sus clientes en un Excel y en papel, y cada pago, referido o canje era lento y fácil de equivocar.

## Usuarios

El personal de recepción, que registra pagos y canjes, y los administradores, que gestionan cuentas, recompensas y respaldos.

## Solución

Una app de escritorio para Windows que funciona sin internet. Los clientes ganan 10 puntos por cada mensualidad pagada y 10 por cada referido que se inscribe, y los canjean por una gorra, una camisa o un suéter. Los puntos no vencen.

## Arquitectura

- Electron con interfaz en React y TypeScript.
- Base de datos SQLite local en la PC del gimnasio, con migraciones.
- Respaldos automáticos al abrir la app y cada hora, conservando los últimos 30.
- Instalador generado con electron-builder y un manual para el personal.

## Decisiones clave y compromisos

- **Local y sin conexión en vez de una app web:** corre solo en la PC de recepción, sin un servidor que mantener en línea.
- **Electron en vez de Tauri:** Smart App Control de Windows bloqueaba los binarios de Rust que Tauri compila en mi PC de desarrollo, así que pasé el proyecto a Electron.
- **Dos roles, verificados en cada comando:** recepción registra clientes, pagos y canjes; solo un admin gestiona usuarios y anula un movimiento, siempre con motivo y dejando rastro.

## Retos

- **Cargar los puntos que ya existían en Excel:** las filas se emparejan por nombre sin tildes o por cédula, las ambiguas se omiten y los nombres parecidos solo se unen si un admin lo confirma.
- **Restauración segura:** se guarda la base actual antes de restaurar y, si algo falla, se deshace.

## Cómo usé la IA

<!-- TODO (con tus palabras). -->

## Resultados

<!-- TODO: una cifra real de uso (clientes registrados, canjes hechos) y, si el dueño acepta, una frase suya. -->

## Qué sigue

<!-- TODO -->
