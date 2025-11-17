import { Module } from '@nestjs/common';
import { CocheraService } from './cochera.service';
import { CocheraController } from './cochera.controller';

@Module({
  controllers: [CocheraController],
  providers: [CocheraService],
})
export class CocheraModule {}
