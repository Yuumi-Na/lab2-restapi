import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;
const ROOMS = ['R301', 'R302', 'R401', 'R402'];

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room && !ROOMS.includes(room)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }
    if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.bookingsService.findAll(room, date, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    if (!ROOMS.includes(dto.room)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }
    if (typeof dto.bookedBy !== 'string' || dto.bookedBy.length < 1 || dto.bookedBy.length > 80) {
      throw new BadRequestException('bookedBy ต้องยาว 1 ถึง 80 ตัวอักษร');
    }
    if (!dto.date || !/^\d{4}-\d{2}-\d{2}$/.test(dto.date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }
    if (!Number.isInteger(dto.startHour) || dto.startHour < 8 || dto.startHour > 18) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็ม 8 ถึง 18');
    }
    if (!Number.isInteger(dto.hours) || dto.hours < 1 || dto.hours > 4) {
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็ม 1 ถึง 4');
    }

    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    if (dto.room !== undefined && !ROOMS.includes(dto.room)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }
    if (dto.bookedBy !== undefined && (typeof dto.bookedBy !== 'string' || dto.bookedBy.length < 1 || dto.bookedBy.length > 80)) {
      throw new BadRequestException('bookedBy ต้องยาว 1 ถึง 80 ตัวอักษร');
    }
    if (dto.date !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(dto.date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }
    if (dto.startHour !== undefined && (!Number.isInteger(dto.startHour) || dto.startHour < 8 || dto.startHour > 18)) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็ม 8 ถึง 18');
    }
    if (dto.hours !== undefined && (!Number.isInteger(dto.hours) || dto.hours < 1 || dto.hours > 4)) {
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็ม 1 ถึง 4');
    }

    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}