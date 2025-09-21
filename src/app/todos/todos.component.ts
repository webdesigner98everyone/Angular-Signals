// src/app/todos/todos.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoStore } from '../todo.store';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h3>Todos — abiertas: {{ store.openCount() }} / {{ store.total() }}</h3>

      <form (submit)="onAdd($event)">
        <input name="text" placeholder="Nueva tarea..." autocomplete="off"/>
        <button type="submit">Agregar</button>
      </form>

      <ul>
        <!-- store.all() es una computed (derivado), y la plantilla llama a la función ()-->
        <li *ngFor="let t of store.all(); trackBy: trackById">
          <label>
            <input type="checkbox" [checked]="t.done" (change)="store.toggle(t.id)" />
            <span [style.textDecoration]="t.done ? 'line-through' : 'none'">
              {{ t.text }}
            </span>
          </label>
          <button (click)="store.remove(t.id)">Eliminar</button>
        </li>
      </ul>
    </section>
  `
})
export class TodosComponent {
  constructor(public store: TodoStore) {}
  trackById = (_: number, t: { id: number }) => t.id;

  onAdd(e: Event) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const input = form.elements.namedItem('text') as HTMLInputElement;
    const value = input.value.trim();
    if (value) this.store.add(value);
    input.value = '';
  }
}
