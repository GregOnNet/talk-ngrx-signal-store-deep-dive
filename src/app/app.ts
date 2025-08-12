import { Component, computed, inject } from '@angular/core';
import { BookStore } from './book-store';

@Component({
  selector: 'app-root',
  template: `
    <h2>Book Store</h2>
    You are reading <strong>{{ book().title }}</strong
    >.

    <button (click)="setBook()">Set a book</button>
    <button (click)="setBookTwo()">Set a book</button>
    <button (click)="setBookThree()">Set a book</button>
    <button (click)="undo()" [disabled]="cannotUndo()">Undo</button>
    <button (click)="redo()" [disabled]="cannotRedo()">Redo</button>
  `,
})
export class App {
  private store = inject(BookStore);

  protected book = this.store.bookOrDefault;
  protected cannotUndo = computed(() => !this.store.canUndo());
  protected cannotRedo = computed(() => !this.store.canRedo());

  setBook() {
    this.store.setBook({
      id: 1,
      title: 'Conflict Communication',
      author: 'Rory Miller',
    });
  }

  setBookTwo() {
    this.store.setBook({
      id: 1,
      title: 'Spiral Dynamics',
      author: 'Beck Cowan',
    });
  }

  setBookThree() {
    this.store.setBook({
      id: 1,
      title: 'Sherlock Holmes',
      author: 'Arthur Conan Doyle',
    });
  }

  undo() {
    this.store.undo();
  }

  redo() {
    this.store.redo();
  }
}
