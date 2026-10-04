import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Card {
  id: number;
  icon: string;
  flipped: boolean;
  matched: boolean;
}

@Component({
  selector: 'app-memory',
  imports: [RouterLink],
  templateUrl: './memory.html',
  styleUrl: './memory.css'
})
export class Memory {
  private readonly icons = ['🚀', '🎮', '⚽', '🎯', '🍕', '🚗'];

  readonly cards = signal<Card[]>([]);
  readonly moves = signal(0);
  readonly matchedPairs = computed(() => this.cards().filter((card) => card.matched).length / 2);

  private lockBoard = false;
  private firstCardId: number | null = null;

  constructor() {
    this.reset();
  }

  flipCard(id: number): void {
    if (this.lockBoard) {
      return;
    }

    const current = this.cards();
    const card = current.find((item) => item.id === id);

    if (!card || card.flipped || card.matched) {
      return;
    }

    this.cards.update((items) =>
      items.map((item) => item.id === id ? { ...item, flipped: true } : item)
    );

    if (this.firstCardId === null) {
      this.firstCardId = id;
      return;
    }

    this.moves.update((value) => value + 1);

    const first = this.cards().find((item) => item.id === this.firstCardId);
    const second = this.cards().find((item) => item.id === id);

    if (!first || !second) {
      return;
    }

    if (first.icon === second.icon) {
      this.cards.update((items) =>
        items.map((item) =>
          item.id === first.id || item.id === second.id
            ? { ...item, matched: true }
            : item
        )
      );
      this.firstCardId = null;
      return;
    }

    this.lockBoard = true;

    setTimeout(() => {
      this.cards.update((items) =>
        items.map((item) =>
          item.id === first.id || item.id === second.id
            ? { ...item, flipped: false }
            : item
        )
      );
      this.firstCardId = null;
      this.lockBoard = false;
    }, 700);
  }

  reset(): void {
    const deck = [...this.icons, ...this.icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        flipped: false,
        matched: false
      }));

    this.cards.set(deck);
    this.moves.set(0);
    this.firstCardId = null;
    this.lockBoard = false;
  }
}