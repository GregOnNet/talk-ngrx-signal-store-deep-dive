import { signalStore } from '@ngrx/signals';
import { withSingleBook } from './plugins/with-single-book';

export const BookStore = signalStore({ providedIn: 'root' }, withSingleBook());
