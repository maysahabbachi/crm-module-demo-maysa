import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateClientDto } from './create-client.dto';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateClientDto) {
    const existing = await this.prisma.client.findUnique({ where: { email: dto.email } });
    if (existing) throw new BadRequestException('Email already registered');

    return this.prisma.client.create({ data: dto });
  }

  async findAll() {
    return this.prisma.client.findMany({ orderBy: { createdAt: 'desc' } });
  }
}