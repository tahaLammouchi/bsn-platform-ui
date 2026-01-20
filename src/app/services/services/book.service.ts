// src/app/services/book.service.ts
import { Injectable, inject } from '@angular/core';
import {Api} from "../api";
import {
  borrowBook, BorrowBook$Params,
  findAllBooks,
  FindAllBooks$Params,
  findBookById,
  FindBookById$Params,
  findBooksByOwner,
  saveBook,
  SaveBook$Params
} from '../functions';
import {BookRequest} from "../models/book-request";


@Injectable({ providedIn: 'root' })
export class BookService {
  private api = inject(Api);

  async findAllBooks(page: number = 0, size: number = 10) {
    const params: FindAllBooks$Params = { page, size };
    return await this.api.invoke(findAllBooks, params);
  }

  async findBooksByOwner(page: number = 0, size: number = 10) {
    const params: FindAllBooks$Params = { page, size };
    return await this.api.invoke(findBooksByOwner, params);
  }

  async findBookById(bookId: number) {
    const params: FindBookById$Params = { 'book-id': bookId };
    return this.api.invoke(findBookById, params);
  }


  async saveBook(book: BookRequest) {
    const params: SaveBook$Params = { body: book };
    return await this.api.invoke(saveBook, params);
  }

  async borrowBook(bookId: number) {
    const params: BorrowBook$Params = { 'book-id': bookId };
    return await this.api.invoke(borrowBook, params);
  }
}
