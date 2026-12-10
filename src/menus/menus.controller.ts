import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

const MAX_LIMIT = 50;
const CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    let maxPriceNumber: number | undefined = undefined;
    if (maxPrice !== undefined) {
      maxPriceNumber = Number(maxPrice);
      if (!Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.menusService.findAll(shop, maxPriceNumber, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    if (typeof dto.name !== 'string' || dto.name.length < 1 || dto.name.length > 120) {
      throw new BadRequestException('name ต้องยาว 1 ถึง 120 ตัวอักษร');
    }
    if (typeof dto.shop !== 'string' || dto.shop.length < 1 || dto.shop.length > 60) {
      throw new BadRequestException('shop ต้องยาว 1 ถึง 60 ตัวอักษร');
    }
    if (!CATEGORIES.includes(dto.category)) {
      throw new BadRequestException('category ต้องเป็น rice, noodle, drink หรือ dessert');
    }
    if (!Number.isInteger(dto.price) || dto.price < 10 || dto.price > 500) {
      throw new BadRequestException('price ต้องเป็นจำนวนเต็ม 10 ถึง 500');
    }
    if (!Number.isInteger(dto.spicyLevel) || dto.spicyLevel < 0 || dto.spicyLevel > 5) {
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็ม 0 ถึง 5');
    }

    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    if (dto.name !== undefined && (typeof dto.name !== 'string' || dto.name.length < 1 || dto.name.length > 120)) {
      throw new BadRequestException('name ต้องยาว 1 ถึง 120 ตัวอักษร');
    }
    if (dto.shop !== undefined && (typeof dto.shop !== 'string' || dto.shop.length < 1 || dto.shop.length > 60)) {
      throw new BadRequestException('shop ต้องยาว 1 ถึง 60 ตัวอักษร');
    }
    if (dto.category !== undefined && !CATEGORIES.includes(dto.category)) {
      throw new BadRequestException('category ต้องเป็น rice, noodle, drink หรือ dessert');
    }
    if (dto.price !== undefined && (!Number.isInteger(dto.price) || dto.price < 10 || dto.price > 500)) {
      throw new BadRequestException('price ต้องเป็นจำนวนเต็ม 10 ถึง 500');
    }
    if (dto.spicyLevel !== undefined && (!Number.isInteger(dto.spicyLevel) || dto.spicyLevel < 0 || dto.spicyLevel > 5)) {
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็ม 0 ถึง 5');
    }

    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}