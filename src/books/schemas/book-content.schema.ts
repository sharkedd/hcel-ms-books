import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class BookContent {
  _id!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, required: true })
  bookId: Types.ObjectId;

  @Prop({ required: true })
  body: string;
}

export type BookContentDocument = BookContent & Document;
export const BookContentSchema = SchemaFactory.createForClass(BookContent);
