import { Component } from '@angular/core';
import { BookSearch } from '../books/book-search/book-search';
import { BookList } from '../books/book-list/book-list';

@Component({
  selector: 'app-home',
  //BookSearch
  imports: [BookList],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
