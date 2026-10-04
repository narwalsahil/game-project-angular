import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.Home)
  },
  {
    path: 'games/tic-tac-toe',
    loadComponent: () =>
      import('./games/tic-tac-toe/tic-tac-toe').then((m) => m.TicTacToe)
  },
  {
    path: 'games/number-guess',
    loadComponent: () =>
      import('./games/number-guess/number-guess').then((m) => m.NumberGuess)
  },
  {
    path: 'games/memory',
    loadComponent: () =>
      import('./games/memory/memory').then((m) => m.Memory)
  },
  {
    path: '**',
    redirectTo: ''
  }
];