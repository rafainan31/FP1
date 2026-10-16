import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Email harus memiliki format yang valid' })
  @IsNotEmpty({ message: 'Email harus diisi' })
  @IsString({ message: 'Email harus berupa teks' })
  email: string;

  @IsNotEmpty({ message: 'Password harus diisi' })
  @IsString({ message: 'Password harus berupa teks' })
  password: string;
}
