# game-project-angular

# Mini Game Portal

Angular 22 + Bootstrap 5.3 mini-game project.

## Your environment

- Angular CLI 22.2.0
- Node.js 22.22.3
- npm 10.9.8
- Windows x64

## Included games

1. Tic-Tac-Toe
2. Number Guess
3. Memory Match

## Install

Open a terminal inside this project:

```bash
npm install
```

Then:

```bash
npm start
```

Open:

```text
http://localhost:4200
```

## Build

```bash
npm run build
```

## Architecture

```text
src/app/
├── games/
│   ├── memory/
│   ├── number-guess/
│   └── tic-tac-toe/
├── pages/
│   └── home/
├── app.config.ts
├── app.routes.ts
├── app.ts
├── app.html
└── app.css
```

The project uses Angular standalone components and lazy-loaded routes.

## Next games to add

- Snake
- 2048
- Rock Paper Scissors
- Whack-a-Mole
- Sudoku
- Simon Says
- Math Quiz
- Typing Speed Test

## Notes

Bootstrap CSS is installed through npm. The games do not require a backend, so the portal can later be deployed as a static Angular site.
