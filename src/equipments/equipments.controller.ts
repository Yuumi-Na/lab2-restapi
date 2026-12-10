import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

const MAX_LIMIT = 50;
const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const STATUSES = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type && !TYPES.includes(type)) {
      throw new BadRequestException('type ไม่ถูกต้อง');
    }
    if (status && !STATUSES.includes(status)) {
      throw new BadRequestException('status ไม่ถูกต้อง');
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.equipmentsService.findAll(type, status, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    if (typeof dto.name !== 'string' || dto.name.length < 1 || dto.name.length > 120) {
      throw new BadRequestException('name ต้องยาว 1 ถึง 120 ตัวอักษร');
    }
    if (!TYPES.includes(dto.type)) {
      throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
    }
    if (!STATUSES.includes(dto.status)) {
      throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
    }
    if (!Number.isInteger(dto.pricePerDay) || dto.pricePerDay < 0 || dto.pricePerDay > 5000) {
      throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็ม 0 ถึง 5000');
    }
    if (!Number.isInteger(dto.year) || dto.year < 2550 || dto.year > 2569) {
      throw new BadRequestException('year ต้องเป็นจำนวนเต็ม 2550 ถึง 2569');
    }

    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    if (dto.name !== undefined && (typeof dto.name !== 'string' || dto.name.length < 1 || dto.name.length > 120)) {
      throw new BadRequestException('name ต้องยาว 1 ถึง 120 ตัวอักษร');
    }
    if (dto.type !== undefined && !TYPES.includes(dto.type)) {
      throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
    }
    if (dto.status !== undefined && !STATUSES.includes(dto.status)) {
      throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
    }
    if (dto.pricePerDay !== undefined && (!Number.isInteger(dto.pricePerDay) || dto.pricePerDay < 0 || dto.pricePerDay > 5000)) {
      throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็ม 0 ถึง 5000');
    }
    if (dto.year !== undefined && (!Number.isInteger(dto.year) || dto.year < 2550 || dto.year > 2569)) {
      throw new BadRequestException('year ต้องเป็นจำนวนเต็ม 2550 ถึง 2569');
    }

    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}