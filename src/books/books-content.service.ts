import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  BookContent,
  BookContentDocument,
} from './schemas/book-content.schema';

@Injectable()
export class BooksContentService {
  constructor(
    @InjectModel(BookContent.name)
    private readonly contentModel: Model<BookContentDocument>,
  ) {}

  async create(dto: { bookId: string; body: string }) {
    return await this.contentModel.create({
      bookId: new Types.ObjectId(dto.bookId),
      body: dto.body,
    });
  }

  async findByBookId(bookId: string) {
    const contenido = await this.contentModel.find().exec();
    console.log(contenido);
    return await this.contentModel
      .findOne({ bookId: new Types.ObjectId(bookId) })
      .exec();
  }

  async update(dto: { bookId: string; body: string }) {
    return await this.contentModel.findOneAndUpdate(
      { bookId: new Types.ObjectId(dto.bookId) },
      { body: dto.body },
      { new: true },
    );
  }
}
