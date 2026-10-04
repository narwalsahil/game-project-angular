import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type Player = 'X' | 'O' | null;

@Component({
  selector: 'app-tic-tac-toe',
  imports: [RouterLink],
  templateUrl: './tic-tac-toe.html',
  styleUrl: './tic-tac-toe.css'
})
export class TicTacToe {
  readonly board = signal<Player[]>(Array(9).fill(null));
  readonly currentPlayer = signal<'X' | 'O'>('X');

  readonly winner = computed<Player>(() => this.getWinner(this.board()));
  readonly isDraw = computed(() =>
    !this.winner() && this.board().every((cell) => cell !== null)
  );

  play(index: number): void {
    if (this.board()[index] || this.winner()) {
      return;
    }

    const next = [...this.board()];
    next[index] = this.currentPlayer();
    this.board.set(next);

    if (!this.getWinner(next)) {
      this.currentPlayer.update((player) => player === 'X' ? 'O' : 'X');
    }
  }

  reset(): void {
    this.board.set(Array(9).fill(null));
    this.currentPlayer.set('X');
  }

  private getWinner(board: Player[]): Player {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (const [a, b, c] of lines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    return null;
  }
}