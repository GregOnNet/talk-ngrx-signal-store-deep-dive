import { Component, inject } from '@angular/core';
import { BookStore } from './book-store';

@Component({
  selector: 'app-root',
  template: `
    <h2>Book Store</h2>
    You are reading <strong>{{ book().title }}</strong
    >.

    <button (click)="setBook()">Set a book</button>
  `,
})
export class App {
  private store = inject(BookStore);

  protected book = this.store.bookOrDefault;

  setBook() {
    this.store.setBook({
      id: 1,
      title: 'Conflict Communication',
      author: 'Rory Miller',
    });
  }
}
