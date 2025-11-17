import { PartialType } from '@nestjs/mapped-types';
import { CreateClienteDto } from './create-cliente.dto';
import { IsOptional, IsInt, IsString, Matches } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateClienteDto extends PartialType(CreateClienteDto) {

    @IsOptional()
    @IsString({ message: 'El DNI debe ser una cadena de texto.' })
    @Matches(/^[0-9]+$/, { message: 'El DNI solo debe contener dígitos.' })
    dni?: string;

    @IsOptional()
    @IsInt({ message: 'El Balneario ID debe ser un número entero.' })
    @Type(() => Number)
    balnearioId?: number;
}