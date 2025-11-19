import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsMongoId()
  createdBy: string;

  @IsString()
  @IsNotEmpty()
  content: string;
}
