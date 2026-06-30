import { IsEnum, IsEmail, IsOptional, IsString, ValidateIf } from 'class-validator';
import { ClientType } from '@prisma/client';

export class CreateClientDto {
  @IsEnum(ClientType)
  type!: ClientType;

  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @ValidateIf((o) => o.type === ClientType.COMPANY)
  @IsString()
  companyName?: string;

  @ValidateIf((o) => o.type === ClientType.COMPANY)
  @IsString()
  siret?: string;

  @IsOptional()
  @IsString()
  industry?: string;

  @ValidateIf((o) => o.type === ClientType.INDIVIDUAL)
  @IsString()
  firstName?: string;

  @ValidateIf((o) => o.type === ClientType.INDIVIDUAL)
  @IsString()
  lastName?: string;
}