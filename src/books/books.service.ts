import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Book, BookDocument } from './schemas/book.schema';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class BookService {
  constructor(
    @InjectModel(Book.name)
    private readonly bookModel: Model<BookDocument>,
  ) {}

  create(dto: { title: string; createdBy: string }) {
    return this.bookModel.create({
      title: dto.title,
      createdBy: new Types.ObjectId(dto.createdBy),
    });
  }

  updateContentId(bookId: string, contentId: string) {
    return this.bookModel.findByIdAndUpdate(
      bookId,
      { contentId: new Types.ObjectId(contentId) },
      { new: true },
    );
  }

  findById(id: string) {
    return this.bookModel.findById(id).lean();
  }

  findAll() {
    return this.bookModel.find().exec();
  }
}
