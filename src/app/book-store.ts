import { signalStore } from '@ngrx/signals';
import { withSingleBook } from './plugins/with-single-book';
import { withUndoRedo } from '@angular-architects/ngrx-toolkit';

export const BookStore = signalStore(
  { providedIn: 'root' },
  withSingleBook(),
  withUndoRedo({ keys: ['book'], maxStackSize: 100 }),
);
