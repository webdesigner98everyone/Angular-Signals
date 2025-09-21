// src/app/counter/counter.component.ts
import { Component, ChangeDetectionStrategy, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <h4>Counter: {{ count() }}</h4>
      <button (click)="decrement()">−</button>
      <button (click)="increment()">+</button>
    </div>
  `
})
export class CounterComponent {
  readonly count = signal(0);

  constructor() {
    // effect corre al menos una vez; registra dependencias leídas
    effect(() => {
      console.debug('[effect] count =', this.count());
    });
  }

  increment() { this.count.update(v => v + 1); }
  decrement() { this.count.update(v => v - 1); }
}
