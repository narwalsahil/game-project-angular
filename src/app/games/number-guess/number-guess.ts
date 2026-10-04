import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-number-guess',
  imports: [FormsModule, RouterLink],
  templateUrl: './number-guess.html',
  styleUrl: './number-guess.css'
})
export class NumberGuess {
  readonly secret = signal(this.randomNumber());
  readonly attempts = signal(0);
  readonly message = signal('I am thinking of a number between 1 and 100.');
  readonly status = signal<'playing' | 'won'>('playing');

  guess = 50;

  submitGuess(): void {
    if (this.status() === 'won') {
      return;
    }

    const value = Number(this.guess);

    if (!Number.isInteger(value) || value < 1 || value > 100) {
      this.message.set('Please enter a whole number from 1 to 100.');
      return;
    }

    this.attempts.update((count) => count + 1);

    if (value === this.secret()) {
      this.status.set('won');
      this.message.set(`Correct! You found it in ${this.attempts()} attempt${this.attempts() === 1 ? '' : 's'}! 🎉`);
    } else if (value < this.secret()) {
      this.message.set('Too low. Try a higher number.');
    } else {
      this.message.set('Too high. Try a lower number.');
    }
  }

  reset(): void {
    this.secret.set(this.randomNumber());
    this.attempts.set(0);
    this.guess = 50;
    this.status.set('playing');
    this.message.set('I am thinking of a number between 1 and 100.');
  }

  private randomNumber(): number {
    return Math.floor(Math.random() * 100) + 1;
  }
}