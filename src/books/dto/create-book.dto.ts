import { IsNotEmpty, IsInt } from "class-validator";

export class CreateBookDto {
    @IsNotEmpty({message: 'Title harus diisi'})
    readonly title: string;

    @IsNotEmpty({message: 'Author harus diisi'})
    readonly author: string;

    @IsNotEmpty({message: 'ISBN harus diisi'})
    readonly isbn: string; 

    @IsNotEmpty({message: 'PublishYear harus diisi'})
    @IsInt({message: 'PublishYear harus diisi'})
    readonly PublishYear: number;
}
