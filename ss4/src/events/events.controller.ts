import { Controller, Post, Body } from '@nestjs/common';
import { IsDateString } from 'class-validator';
import { IsAfterDate } from './is-after-date.decorator';
export class CreateEventDto {
  @IsDateString({strict:true}) startDate!: string;
  @IsDateString({strict:true})
  @IsAfterDate('startDate',{message:'Ngày kết thúc phải lớn hơn ngày bắt đầu.'}) endDate!: string;
}
@Controller('events')
export class EventsController {
  @Post() create(@Body() dto:CreateEventDto) { return dto; }
}
