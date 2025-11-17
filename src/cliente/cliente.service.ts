import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Cliente, Prisma } from '@prisma/client';

@Injectable()
export class ClienteService {
  constructor(private prisma: PrismaService) { }

  async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    try {
      return await this.prisma.cliente.create({
        data: createClienteDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Ya existe un cliente con el DNI proporcionado.`);
      }
      throw error;
    }
  }

  async findAll(): Promise<Cliente[]> {
    return this.prisma.cliente.findMany();
  }

  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.prisma.cliente.findUnique({
      where: {
        id: id
      },
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado.`);
    }

    return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto): Promise<Cliente> {
    try {
      return await this.prisma.cliente.update({
        where: { id: id },
        data: updateClienteDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Cliente con ID ${id} no encontrado.`);
        }
        if (error.code === 'P2002') {
          throw new ConflictException(`El DNI que intentas asignar ya existe en otro cliente.`);
        }
      }
      throw error;
    }
  }

  async remove(id: number): Promise<Cliente> {
    try {
      return await this.prisma.cliente.delete({
        where: { id: id },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException(`Cliente con ID ${id} no encontrado para eliminar.`);
      }
      throw error;
    }
  }
}