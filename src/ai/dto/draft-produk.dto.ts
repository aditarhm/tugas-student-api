import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class DraftProdukDto {
  @IsString()
  @IsNotEmpty({ message: 'Prompt tidak boleh kosong.' })
  @MinLength(3, { message: 'Prompt minimal 3 karakter.' })
  @MaxLength(500, { message: 'Prompt maksimal 500 karakter.' })
  prompt!: string;
}