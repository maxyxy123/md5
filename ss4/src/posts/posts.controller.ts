import { Controller, Patch, Body, Param, ParseIntPipe } from '@nestjs/common';
import { IntersectionType } from '@nestjs/mapped-types';
import { IsString, IsNotEmpty, IsBoolean, IsIn } from 'class-validator';
export class UpdatePostDto {
  @IsString() @IsNotEmpty() title!: string;
  @IsString() @IsNotEmpty() content!: string;
}
export class AdditionalPrivilegesDto {
  @IsIn(['admin','editor']) role!: string;
  @IsBoolean() canPublish!: boolean;
}
export class UpdatePostWithPrivilegesDto extends IntersectionType(UpdatePostDto, AdditionalPrivilegesDto) {}
@Controller('posts')
export class PostsController {
  @Patch(':id') update(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdatePostWithPrivilegesDto) { return {id,...dto}; }
}
