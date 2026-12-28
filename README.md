# Mali Userzy

Wizualna platforma do nauki podstaw programowania dla dzieci.

## Wymagania

- Node.js 24
- npm 11
- Docker Desktop (opcjonalnie)

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Frontend: http://localhost:3000

Backend: http://localhost:3001/api/health

## Docker Compose

```bash
docker compose up --build
```

## Dostępne komendy

- `npm run dev` - uruchamia frontend i backend
- `npm run build` - buduje obie aplikacje
- `npm run lint` - uruchamia lintowanie
- `npm test` - uruchamia testy
- `npm run test:coverage -w frontend` - raport pokrycia testami frontendu
- `npm run test:e2e -w frontend` - testy Playwright
- `npm run storybook -w frontend` - Storybook na porcie 6006
- `npm run build-storybook -w frontend` - statyczny build Storybooka
- `npm run clean:ports` - zwalnia porty 3000, 3001 i 6006
- `npm run check:updates` - pokazuje dostępne aktualizacje paczek
- `npm run update:packages` - zapisuje aktualizacje wersji do manifestów
- `npm run lint-staged` - uruchamia Biome dla plików objętych pre-commit
