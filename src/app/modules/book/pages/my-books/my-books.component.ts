import {Component, OnInit} from '@angular/core';
import {PageResponseBookResponse} from "../../../../services/models/page-response-book-response";
import {BookService} from "../../../../services/services/book.service";
import {Router} from "@angular/router";
import {BookResponse} from "../../../../services/models/book-response";

@Component({
  selector: 'app-my-books',
  templateUrl: './my-books.component.html',
  styleUrls: ['./my-books.component.scss']
})
export class MyBooksComponent implements OnInit{
  public bookResponse: PageResponseBookResponse = {};
  public page = 0;
  public size = 5;

  ngOnInit(): void {
    this.findAllBooks();
  }

  constructor(
    private bookService: BookService,
    private router: Router
  ) {
  }
  private findAllBooks() {
    this.bookService.findBooksByOwner(
      this.page,
      this.size
    ).then(books => {
      this.bookResponse = books;
    })
  }

  goToFirstPage() {
    this.page = 0;
    this.findAllBooks();
  }

  goToPreviousPage() {
    if (this.page > 0) {
      this.page--;
      this.findAllBooks();
    }
  }

  goToPage(page: number) {
    this.page = page;
    this.findAllBooks();
  }

  goToLastPage() {
    if (this.bookResponse.totalPages !== undefined) {
      this.page = this.bookResponse.totalPages - 1;
      this.findAllBooks();
    }
  }

  goToNextPage() {
    if (this.bookResponse.totalPages !== undefined && this.page < this.bookResponse.totalPages - 1) {
      this.page++;
      this.findAllBooks();
    }
  }

  editBook(book: BookResponse) {

  }

  archiveBook(book: BookResponse) {

  }

  shareBook(book: BookResponse) {

  }
}
