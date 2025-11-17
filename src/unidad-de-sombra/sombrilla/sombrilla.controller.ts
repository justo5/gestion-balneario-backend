import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SombrillaService } from './sombrilla.service';
import { CreateSombrillaDto } from './dto/create-sombrilla.dto';
import { UpdateSombrillaDto } from './dto/update-sombrilla.dto';

@Controller('sombrilla')
export class SombrillaController {
  constructor(private readonly sombrillaService: SombrillaService) {}

  @Post()
  create(@Body() createSombrillaDto: CreateSombrillaDto) {
    return this.sombrillaService.create(createSombrillaDto);
  }

  @Get()
  findAll() {
    return this.sombrillaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sombrillaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSombrillaDto: UpdateSombrillaDto) {
    return this.sombrillaService.update(+id, updateSombrillaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sombrillaService.remove(+id);
  }
}
