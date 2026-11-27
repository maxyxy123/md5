import { Controller, Post, Get, Body, Query, Param, ParseIntPipe, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, FileValidator } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { mkdir, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { extname, join } from 'node:path';
import { CreateUserDto } from './create-user.dto';
import { PaginationDto } from './pagination.dto';
class ImageValidator extends FileValidator<Record<string, never>> {
  isValid(file?: Express.Multer.File): boolean {
    if (!file?.buffer) return false;
    const ext = extname(file.originalname).toLowerCase();
    const b = file.buffer;
    return (ext === '.png' && file.mimetype === 'image/png' && b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) ||
      (ext === '.jpg' && file.mimetype === 'image/jpeg' && b.subarray(0,3).equals(Buffer.from([255,216,255])));
  }
  buildErrorMessage() { return 'Chỉ chấp nhận ảnh .png hoặc .jpg hợp lệ.'; }
}
@Controller('users')
export class UsersController {
  @Post() create(@Body() dto: CreateUserDto) { return { message: 'Đăng ký thành công', phone: dto.phone }; }
  @Get() findAll(@Query() dto: PaginationDto) {
    console.log('Pagination:', dto, 'page:', typeof dto.page, 'limit:', typeof dto.limit);
    const users = [{id:1,name:'An'},{id:2,name:'Binh'},{id:3,name:'Chi'},{id:4,name:'Dung'}];
    users.sort((a,b) => (dto.sortBy === 'id' ? a.id-b.id : a.name.localeCompare(b.name)) * (dto.sortOrder === 'asc' ? 1 : -1));
    return { ...dto, total: users.length, data: users.slice((dto.page-1)*dto.limit,dto.page*dto.limit) };
  }
  @Post(':id/avatar')
  @UseInterceptors(FileInterceptor('avatar', { limits: { fileSize: 2*1024*1024 } }))
  async upload(@Param('id', ParseIntPipe) id: number, @UploadedFile(new ParseFilePipe({ validators: [new MaxFileSizeValidator({maxSize: 2*1024*1024+1}), new ImageValidator({})] })) file: Express.Multer.File) {
    const filename = `${id}-${randomUUID()}${extname(file.originalname).toLowerCase()}`;
    await mkdir('uploads', {recursive:true});
    await writeFile(join('uploads',filename),file.buffer);
    return {message:'Upload thành công', userId:id, filename, size:file.size};
  }
}
