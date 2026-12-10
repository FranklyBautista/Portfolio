---
title: Multi-currency expense assistant
tagline: Log expenses in plain language over Telegram, in bolívares, Colombian pesos, US dollars or USDT, and see everything in a web panel and an Android app.
order: 1
status: live
stack: [Python, FastAPI, aiogram, PostgreSQL (Supabase), Gemini, Next.js, Expo, Docker]
links:
  repo: https://github.com/FranklyBautista/asistente-gastos-multimoneda
  demo: https://asistente-gastos-multimoneda.vercel.app/descargar
---

<!-- TODO: add links.video in the frontmatter once the demo video is recorded (docs/DEMO.md has the script). -->

## Problem

Living in Venezuela, I handle four currencies at once: bolívares, Colombian pesos, US dollars and USDT, with exchange rates that move every day. Single-currency apps turn every entry into a manual conversion.

## Users

Built for myself first, since I live with those four currencies. Anyone can try it from the public page with a one-click demo account, without installing anything.

## Solution

A Telegram bot that understands messages such as "paid 70 bs for the bus" or "changed 50 usdt to bs at 985", stores each movement in its original currency with the rate of that moment, answers questions about your spending and sends a weekly summary. A Next.js web panel and an Android app (Expo) show balances, movements, charts and debts.

## Architecture

- **Bot:** aiogram behind a FastAPI webhook, in Docker. Layers `chat` → `services` → `extraction`, `rates`, `db` → `llm` → `domain`; `import-linter` checks the direction of the imports in CI.
- **Data:** PostgreSQL on Supabase, with migrations, pgTAP tests and row-level security for the web and mobile clients.
- **Rates:** one client per source, refreshed every hour by APScheduler and stored with their history.
- **Clients:** web on Vercel and Android APK, both reading through views and RPCs under RLS.

## Key decisions & trade-offs

- **Original currency plus a rate snapshot** on every movement, instead of converting everything to dollars: the history stays true even when the rate moves.
- **The LLM extracts, the code calculates.** Gemini returns a validated JSON schema; totals come from fixed SQL and templates, so no number can be invented.
- **Ask instead of guess:** if the currency is unclear (for example `$`, which can be dollars or pesos), the bot asks with buttons.
- Every important decision is written down as an ADR in `docs/decisions/`.

## Challenges

- **Rate sources that fail:** the last saved rate is used and flagged as stale after six hours, with a chain of backup sources and a filter that rejects jumps of more than 25%.
- **Telegram retries and fast messages:** an idempotency table and a lock per user keep a correction from overtaking the entry it corrects.

## How I used AI

<!-- TODO (in your own words): what you delegated to Claude Code, what you reviewed and what you corrected. Mention the evaluation set and the ADRs as proof of your judgment. -->

## Results

- Evaluation set of 73 phrases: 95.8% exact on the first run with Gemini, and every ambiguous currency asked about (14 of 14).
- Nightly backups with a tested restore, and a health-check alert if rates stop arriving.

## What's next

<!-- TODO: e.g. moving the bot from Railway to a VPS. -->
