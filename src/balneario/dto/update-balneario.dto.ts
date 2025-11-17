import { PartialType } from '@nestjs/mapped-types';
import { CreateBalnearioDto } from './create-balneario.dto';

export class UpdateBalnearioDto extends PartialType(CreateBalnearioDto) {}
