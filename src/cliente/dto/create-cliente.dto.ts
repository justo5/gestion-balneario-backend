// src/cliente/dto/create-cliente.dto.ts
import { IsString, IsNotEmpty, IsOptional, IsInt, Matches } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateClienteDto {

    @IsNotEmpty({ message: 'El nombre es obligatorio.' })
    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    nombre: string;

    @IsString({ message: 'El DNI debe ser una cadena de texto.' })
    @Matches(/^[0-9]+$/, { message: 'El DNI solo debe contener dígitos.' })
    dni: string;

    @IsString({ message: 'El teléfono debe ser una cadena de texto.' })
    telefono: string;

    @IsOptional()
    @IsInt({ message: 'El Balneario ID debe ser un número entero.' })
    @Type(() => Number)
    balnearioId?: number;
}