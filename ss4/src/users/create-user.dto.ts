import { IsString, Matches } from 'class-validator';
export class CreateUserDto {
  @IsString()
  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).+$/, { message: 'Mật khẩu phải có ít nhất 1 chữ hoa, 1 chữ thường và 1 số.' })
  password!: string;

  @IsString()
  @Matches(/^(?:0|\+84)[35789]\d{8}$/, { message: 'Số điện thoại di động Việt Nam không hợp lệ.' })
  phone!: string;
}
