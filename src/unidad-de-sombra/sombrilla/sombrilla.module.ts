import { Module } from '@nestjs/common';
import { SombrillaService } from './sombrilla.service';
import { SombrillaController } from './sombrilla.controller';

@Module({
  controllers: [SombrillaController],
  providers: [SombrillaService],
})
export class SombrillaModule {}
