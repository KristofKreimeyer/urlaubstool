# Urlaubstool

Internes Tool zur Buchung und Verwaltung des Urlaubs aller Mitarbeiter.

Stack: [Next.js](https://nextjs.org) (App Router) mit TypeScript und Tailwind CSS.
Geplant sind Login über Microsoft 365 (Entra ID), PostgreSQL mit Prisma und
Hosting bei Mittwald.

## Voraussetzungen

- Node.js 22 oder neuer (siehe `.nvmrc`; mit nvm: `nvm use`)
- npm (kommt mit Node.js)

## Lokales Setup

```bash
git clone https://github.com/KristofKreimeyer/urlaubstool.git
cd urlaubstool
npm ci
cp .env.example .env.local
npm run dev
```

Die App läuft dann unter [http://localhost:3000](http://localhost:3000).

## Befehle

| Befehl                 | Zweck                               |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Entwicklungsserver starten          |
| `npm run build`        | Produktions-Build erstellen         |
| `npm start`            | Produktions-Build starten           |
| `npm run lint`         | ESLint ausführen                    |
| `npm run typecheck`    | TypeScript prüfen                   |
| `npm run format`       | Code mit Prettier formatieren       |
| `npm run format:check` | Formatierung prüfen, ohne zu ändern |
| `npm test`             | Tests einmal ausführen (Vitest)     |
| `npm run test:watch`   | Tests im Watch-Modus                |

## Tests

Tests liegen neben dem Code als `*.test.ts` bzw. `*.test.tsx` und laufen mit
[Vitest](https://vitest.dev) und der React Testing Library in jsdom.

## Umgebungsvariablen

Vorlage ist `.env.example`. Lokale Werte gehören in `.env.local`, die nicht
eingecheckt wird.

## Arbeitsweise

- `main` ist geschützt. Änderungen laufen über Pull Requests.
- Branchname oder PR-Titel enthält den Jira-Schlüssel, z. B.
  `feature/DEV-143/entra-login`. Dann aktualisiert Jira den Ticketstatus
  automatisch.
