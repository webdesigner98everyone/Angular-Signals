import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TickerComponent } from './ticker/ticker.component'; // 👈 importa el ticker
import { CounterComponent } from './counter/counter.component'; // 👈 agregamos el counter
import { TodosComponent } from './todos/todos.component'; // 👈 importamos

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,FormsModule,TickerComponent,CounterComponent,TodosComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  // --- Ejemplo 1: Counter con Signals ---
  counter = signal(0);
  doubleCounter = computed(() => this.counter() * 2);

  increment() {
    this.counter.update(c => c + 1);
  }
  decrement() {
    this.counter.update(c => c - 1);
  }

  // --- Ejemplo 2: Lista de To-Dos con Signals ---
  todos = signal<string[]>([]);
  newTodo = signal('');

  addTodo() {
    if (this.newTodo().trim()) {
      this.todos.update(list => [...list, this.newTodo().trim()]);
      this.newTodo.set('');
    }
  }
  removeTodo(index: number) {
    this.todos.update(list => list.filter((_, i) => i !== index));
  }
}