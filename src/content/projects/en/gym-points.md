---
title: Puntos 29GYM
tagline: Loyalty points desktop app for a local gym, used every day at the front desk.
order: 2
status: production
stack: [Electron, React, TypeScript, SQLite]
---

<!-- TODO: before publishing, ask the gym owner for permission to name the gym and show screenshots. All screenshots and the video must use a demo database with made-up names and ID numbers. -->

## Problem

The gym kept its customers' loyalty points in an Excel sheet and on paper, which made every payment, referral and reward slow and easy to get wrong.

## Users

The front desk staff, who register payments and rewards, and the administrators, who manage accounts, rewards and backups.

## Solution

A Windows desktop app that works without internet. Customers earn 10 points for each monthly payment and 10 for each referred member who signs up, and redeem them for a cap, a shirt or a sweater. Points never expire.

## Architecture

- Electron with a React and TypeScript interface.
- Local SQLite database on the gym's PC, with migrations.
- Automatic backups when the app opens and every hour, keeping the last 30.
- Installer built with electron-builder, plus a staff manual.

## Key decisions & trade-offs

- **Local and offline instead of a web app:** it runs only on the front desk PC, with no server to keep online.
- **Electron instead of Tauri:** Windows Smart App Control blocked the Rust binaries that Tauri compiles on my development machine, so I moved the project to Electron.
- **Two roles, checked on every command:** the front desk registers customers, payments and rewards; only an admin manages users and voids a movement, always with a reason and an audit trail.

## Challenges

- **Importing the existing points from Excel:** rows are matched by name without accents or by ID number, ambiguous rows are skipped, and similar names are only merged when an admin confirms them.
- **Safe restore:** the current database is saved before restoring, and a failed restore is rolled back.

## How I used AI

<!-- TODO (in your own words). -->

## Results

<!-- TODO: a real usage figure (customers registered, rewards redeemed) and, if the owner agrees, a short quote. -->

## What's next

<!-- TODO -->
