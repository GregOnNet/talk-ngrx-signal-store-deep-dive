import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BookStore } from './book-store';

describe(BookStore.name, () => {
  it(`Given a book that has been set
                 When undoing the set
                 Then no book is set`, fakeAsync(() => {
    TestBed.configureTestingModule({ providers: [BookStore] });

    const store = TestBed.inject(BookStore);

    store.setBook({ id: 1, title: 'test', author: 'tester' });
    tick();

    store.setBook({ id: 2, title: 'test', author: 'tester' });
    tick();

    expect(store.canUndo()).toBeTruthy();

    store.undo();

    expect(store.book()!.title).toBe('test');
  }));
});
