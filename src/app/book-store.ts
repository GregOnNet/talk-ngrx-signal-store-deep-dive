import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withProps,
  withState,
} from '@ngrx/signals';
import { Logger } from './logger';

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
  withProps(() => ({
    logger: inject(Logger),
  })),
  withComputed((store) => ({
    bookOrDefault: computed(
      () =>
        store.book() ?? ({ id: 0, author: 'n/a', title: 'n/a' } satisfies Book),
    ),
  })),
  withMethods((store) => ({
    setBook: (book: Book) => {
      patchState(store, (state) => ({
        ...state,
        book,
      }));

      store.logger.log(`Set book "${book.title}" (${book.id})`);
    },
  })),
);
