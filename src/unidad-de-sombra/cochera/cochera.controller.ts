import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CocheraService } from './cochera.service';
import { CreateCocheraDto } from './dto/create-cochera.dto';
import { UpdateCocheraDto } from './dto/update-cochera.dto';

@Controller('cochera')
export class CocheraController {
  constructor(private readonly cocheraService: CocheraService) {}

  @Post()
  create(@Body() createCocheraDto: CreateCocheraDto) {
    return this.cocheraService.create(createCocheraDto);
  }

  @Get()
  findAll() {
    return this.cocheraService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cocheraService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCocheraDto: UpdateCocheraDto) {
    return this.cocheraService.update(+id, updateCocheraDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cocheraService.remove(+id);
  }
}
