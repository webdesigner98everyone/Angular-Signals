// src/app/todo.store.ts
import { Injectable, signal, computed } from '@angular/core';
import { Todo } from './todo.model';

@Injectable({ providedIn: 'root' })
export class TodoStore {
  // estado base: array de todos
  private readonly _todos = signal<Todo[]>([
    { id: 1, text: 'Aprender Signals', done: true },
    { id: 2, text: 'Preparar demo para exposición', done: false },
  ]);

  // selectores derivados (readonly)
  readonly all = computed(() => this._todos());
  readonly total = computed(() => this._todos().length);
  readonly openCount = computed(() => this._todos().filter(t => !t.done).length);

  // mutaciones
  add(text: string) {
    const id = (this._todos().at(-1)?.id ?? 0) + 1;
    // mutate modifica en sitio, eficiente para arrays/objetos
    this._todos.mutate(list => list.push({ id, text, done: false }));
  }

  toggle(id: number) {
    this._todos.mutate(list => {
      const t = list.find(x => x.id === id);
      if (t) t.done = !t.done;
    });
  }

  remove(id: number) {
    this._todos.mutate(list => {
      const idx = list.findIndex(x => x.id === id);
      if (idx >= 0) list.splice(idx, 1);
    });
  }
}
