import {Component, OnInit} from '@angular/core';
import { BookService } from 'src/app/services/services/book.service';
import {Router} from "@angular/router";
import {PageResponseBookResponse} from "../../../../services/models/page-response-book-response";
import {BookResponse} from "../../../../services/models/book-response";

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.scss']
})
export class BookListComponent implements OnInit {
  public bookResponse: PageResponseBookResponse = {};
  public page = 0;
  public size = 5;
  public message: string = "";
  public messageType: string = "success";

  ngOnInit(): void {
    this.findAllBooks();
  }

  constructor(
    private bookService: BookService,
    private router: Router
  ) {
  }
  private findAllBooks() {
    this.bookService.findAllBooks(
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
    if (!this.bookResponse.first) {
      this.page--;
      this.findAllBooks();
    }
  }

  goToPage(page: number) {
    this.page = page;
    this.findAllBooks();
  }

  goToLastPage() {
    if (!this.bookResponse.last && this.bookResponse.totalPages !== undefined) {
      this.page = this.bookResponse.totalPages - 1;
      this.findAllBooks();
    }
  }

  goToNextPage() {
    if (this.bookResponse.totalPages !== undefined && !this.bookResponse.last) {
      this.page++;
      this.findAllBooks();
    }
  }

  borrowBook(book: BookResponse) {
    this.message = "";
    this.bookService.borrowBook(book.id!).then(() => {
      this.messageType = "success";
      this.message = "Book successfully borrowed !";
    }).catch((err) => {
      console.log(err);
      this.messageType = "danger";
      this.message = err.error.error;
    });
  }
}
