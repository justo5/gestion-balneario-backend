import { Injectable } from '@nestjs/common';
import { CreateSombrillaDto } from './dto/create-sombrilla.dto';
import { UpdateSombrillaDto } from './dto/update-sombrilla.dto';

@Injectable()
export class SombrillaService {
  create(createSombrillaDto: CreateSombrillaDto) {
    return 'This action adds a new sombrilla';
  }

  findAll() {
    return `This action returns all sombrilla`;
  }

  findOne(id: number) {
    return `This action returns a #${id} sombrilla`;
  }

  update(id: number, updateSombrillaDto: UpdateSombrillaDto) {
    return `This action updates a #${id} sombrilla`;
  }

  remove(id: number) {
    return `This action removes a #${id} sombrilla`;
  }
}
