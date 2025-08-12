import { Component, inject } from '@angular/core';
import { BookStore } from './book-store';

@Component({
  selector: 'app-root',
  template: `
    <h2>Book Store</h2>
    You are reading <strong>{{ book().title }}</strong
    >.
  `,
})
export class App {
  private store = inject(BookStore);

  protected book = this.store.bookOrDefault;
}
