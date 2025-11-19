import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Book, BookSchema } from './schemas/book.schema';
import { BookContent, BookContentSchema } from './schemas/book-content.schema';
import { BookService } from './books.service';
import { BooksContentService } from './books-content.service';
import { BookController } from './books.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Book.name, schema: BookSchema },
      { name: BookContent.name, schema: BookContentSchema },
    ]),
  ],
  controllers: [BookController],
  providers: [BookService, BooksContentService],
})
export class BooksModule {}
