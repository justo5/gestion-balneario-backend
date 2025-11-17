import { Injectable } from '@nestjs/common';
import { CreateBalnearioDto } from './dto/create-balneario.dto';
import { UpdateBalnearioDto } from './dto/update-balneario.dto';

@Injectable()
export class BalnearioService {
  create(createBalnearioDto: CreateBalnearioDto) {
    return 'This action adds a new balneario';
  }

  findAll() {
    return `This action returns all balneario`;
  }

  findOne(id: number) {
    return `This action returns a #${id} balneario`;
  }

  update(id: number, updateBalnearioDto: UpdateBalnearioDto) {
    return `This action updates a #${id} balneario`;
  }

  remove(id: number) {
    return `This action removes a #${id} balneario`;
  }
}
