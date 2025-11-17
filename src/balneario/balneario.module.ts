import { Module } from '@nestjs/common';
import { BalnearioService } from './balneario.service';
import { BalnearioController } from './balneario.controller';

@Module({
  controllers: [BalnearioController],
  providers: [BalnearioService],
})
export class BalnearioModule {}
