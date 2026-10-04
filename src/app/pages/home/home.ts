import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface GameCard {
  title: string;
  description: string;
  icon: string;
  route: string;
  difficulty: string;
  accent: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly games: GameCard[] = [
    {
      title: 'Tic-Tac-Toe',
      description: 'Classic 3×3 strategy. Play X vs O and try to get three in a row.',
      icon: '❌',
      route: '/games/tic-tac-toe',
      difficulty: 'Easy',
      accent: 'primary'
    },
    {
      title: 'Number Guess',
      description: 'Guess the secret number between 1 and 100 using the fewest attempts.',
      icon: '🔢',
      route: '/games/number-guess',
      difficulty: 'Easy',
      accent: 'success'
    },
    {
      title: 'Memory Match',
      description: 'Flip cards, remember positions and match all the pairs.',
      icon: '🧠',
      route: '/games/memory',
      difficulty: 'Medium',
      accent: 'warning'
    }
  ];
}