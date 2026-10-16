import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'Nama harus diisi' })
  @IsString({ message: 'Nama harus berupa teks' })
  name: string;

  @IsEmail({}, { message: 'Email harus memiliki format yang valid' })
  @IsNotEmpty({ message: 'Email harus diisi' })
  @IsString({ message: 'Email harus berupa teks' })
  email: string;

  @IsNotEmpty({ message: 'Password harus diisi' })
  @IsString({ message: 'Password harus berupa teks' })
  password: string;

  @IsNotEmpty({ message: 'Konfirmasi password harus diisi' })
  @IsString({ message: 'Konfirmasi password harus berupa teks' })
  confirmPassword: string;
}
