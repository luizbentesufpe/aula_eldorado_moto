import { Component, computed, Input, signal } from '@angular/core';
import { Book } from '../../models/book.model';
import { BookCard } from '../book-card/book-card';

@Component({
  selector: 'app-book-list',
  imports: [BookCard],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss',
})
export class BookList {
  @Input() item = '';
  private _books = signal<Book[]>([  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', year: 2008, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3c8ZDI6Q3QMi7XyklpH_r6FX4AdZJpjaorw&s" },
    { id: 2, title: 'Design Patterns', author: 'GoF', year: 1994, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv-Cz3OCwt-2eSg4fa08_xIINdciM307iESQ&s" },
    { id: 3, title: 'Refactoring', author: 'Martin Fowler', year: 2018, photo: "https://jblitoral.com.br/wp-content/uploads/2024/02/foto-doguinho-1.jpeg?v=02.02.12.51.48" }]);
  books = computed(() => this._books());
}
