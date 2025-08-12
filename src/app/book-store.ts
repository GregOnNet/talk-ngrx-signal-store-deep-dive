import { computed } from '@angular/core';
import { signalStore, withComputed, withState } from '@ngrx/signals';

type Book = {
  id: number;
  title: string;
  author: string;
};

type BookState = {
  book: Book | null;
};

const initialState: BookState = { book: null };

export const BookStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    bookOrDefault: computed(
      () =>
        store.book() ?? ({ id: 0, author: 'n/a', title: 'n/a' } satisfies Book),
    ),
  })),
);
