import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';

export class UpdateContentDto {
  @IsMongoId()
  bookId: string;

  @IsString()
  @IsNotEmpty()
  body: string;
}
