import { PartialType } from '@nestjs/mapped-types';
import { CreateSombrillaDto } from './create-sombrilla.dto';

export class UpdateSombrillaDto extends PartialType(CreateSombrillaDto) {}
