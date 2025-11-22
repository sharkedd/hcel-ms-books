import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { BookService } from './books.service';
import { BooksContentService } from './books-content.service';
import { CreateBookDto } from './dto/create-book.dto';
import { CreateContentDto } from './dto/create-content.dto';
import { UpdateContentDto } from './dto/update-content.dto';
import { isMarkedAsUntransferable } from 'worker_threads';

@Controller()
export class BookController {
  constructor(
    private readonly bookService: BookService,
    private readonly contentService: BooksContentService,
  ) {}

  // 1️⃣ Crear libro (sin contenido todavía)
  @MessagePattern({ cmd: 'create-book' })
  async createFullBook(
    @Payload() dto: { title: string; content: string; createdBy: string },
  ) {
    console.log('Creando libro completo:', dto);

    const book = await this.bookService.create({
      title: dto.title,
      createdBy: dto.createdBy,
    });

    const content = await this.contentService.create({
      bookId: book._id.toString(),
      body: dto.content,
    });

    await this.bookService.updateContentId(
      book._id.toString(),
      content._id.toString(),
    );

    return {
      ...book.toObject(),
      content: content.toObject(),
    };
  }

  @MessagePattern({ cmd: 'books-get-all' })
  async getAllBooks() {
    console.log('Obteniendo todos los libros');
    return this.bookService.findAll();
  }

  // 3️⃣ Obtener SOLO metadata
  @MessagePattern({ cmd: 'books-get-by-id' })
  getBook(@Payload() bookId: string) {
    console.log('Obteniendo metadata del libro con ID:', bookId);
    return this.bookService.findById(bookId);
  }

  // 4️⃣ Obtener SOLO contenido
  @MessagePattern({ cmd: 'get-content' })
  getBookContent(@Payload() bookId: string) {
    console.log('books.content.get called with bookId:', bookId);
    return this.contentService.findByBookId(bookId);
  }

  // 5️⃣ Obtener metadata + contenido (sin populate)
  @MessagePattern({ cmd: 'get-full-book' })
  async getBookFull(@Payload() bookId: string) {
    console.log('books.getFull called with bookId:', bookId);
    const book = await this.bookService.findById(bookId);
    if (!book) {
      console.log('books.getFull: libro no encontrado:', bookId);
      return null;
    }

    const content = await this.contentService.findByBookId(bookId);
    console.log('books.getFull: metadata y contenido obtenidos', {
      book,
      content,
    });
    return { ...book, content };
  }

  // 6️⃣ Actualizar contenido del libro
  @MessagePattern({ cmd: 'update-content' })
  updateContent(@Payload() dto: UpdateContentDto) {
    console.log('books.content.update called with DTO:', dto);
    return this.contentService.update(dto);
  }
}
