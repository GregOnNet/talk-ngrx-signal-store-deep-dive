import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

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
);
