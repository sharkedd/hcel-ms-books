import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';

export class CreateContentDto {
  @IsMongoId()
  bookId: string;

  @IsString()
  @IsNotEmpty()
  body: string;
}
