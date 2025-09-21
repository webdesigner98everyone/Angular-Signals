// src/app/ticker/ticker.component.ts
import { Component } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { interval, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-ticker',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h5>Tick: {{ clock() | date:'mediumTime' }}</h5>
      <p>Esto demuestra toSignal() — Observable → Signal</p>
    </div>
  `
})
export class TickerComponent {
  // observable que emite cada segundo
  private readonly tick$ = interval(1000).pipe(map(i => Date.now()));
  // toSignal convierte observable a Signal (cuidado: crea subscripción que se limpia en destroy)
  readonly clock = toSignal(this.tick$, { initialValue: Date.now() });
}
