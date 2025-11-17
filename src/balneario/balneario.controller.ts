import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BalnearioService } from './balneario.service';
import { CreateBalnearioDto } from './dto/create-balneario.dto';
import { UpdateBalnearioDto } from './dto/update-balneario.dto';

@Controller('balneario')
export class BalnearioController {
  constructor(private readonly balnearioService: BalnearioService) {}

  @Post()
  create(@Body() createBalnearioDto: CreateBalnearioDto) {
    return this.balnearioService.create(createBalnearioDto);
  }

  @Get()
  findAll() {
    return this.balnearioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.balnearioService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBalnearioDto: UpdateBalnearioDto) {
    return this.balnearioService.update(+id, updateBalnearioDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.balnearioService.remove(+id);
  }
}
