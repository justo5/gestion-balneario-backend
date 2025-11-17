import { PartialType } from '@nestjs/mapped-types';
import { CreateCocheraDto } from './create-cochera.dto';

export class UpdateCocheraDto extends PartialType(CreateCocheraDto) {}
