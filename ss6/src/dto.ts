import { IsEmail, IsString, MinLength, IsInt, Min, IsUrl } from 'class-validator';
export class LoginDto {
  @IsEmail() email: string;
  @IsString() @MinLength(8) password: string;
}
export class RegisterDto extends LoginDto {
  @IsInt() @Min(1) departmentId: number;
  @IsUrl() avatarUrl: string;
}
export class RefreshDto { @IsString() @MinLength(32) refresh_token: string; }
export class SalaryDto { @IsInt() @Min(0) amount: number; }
