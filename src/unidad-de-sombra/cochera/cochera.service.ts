import { Injectable } from '@nestjs/common';
import { CreateCocheraDto } from './dto/create-cochera.dto';
import { UpdateCocheraDto } from './dto/update-cochera.dto';

@Injectable()
export class CocheraService {
  create(createCocheraDto: CreateCocheraDto) {
    return 'This action adds a new cochera';
  }

  findAll() {
    return `This action returns all cochera`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cochera`;
  }

  update(id: number, updateCocheraDto: UpdateCocheraDto) {
    return `This action updates a #${id} cochera`;
  }

  remove(id: number) {
    return `This action removes a #${id} cochera`;
  }
}
