import { IsEnum, IsNumber, IsString, IsUUID, IsDateString } from 'class-validator';
import { OpportunityStage } from '@prisma/client';

export class CreateOpportunityDto {
  @IsString()
  title!: string;

  @IsNumber()
  amount!: number;

  @IsEnum(OpportunityStage)
  stage!: OpportunityStage;

  @IsDateString()
  expectedClose!: string;

  @IsUUID()
  clientId!: string;
}

export class UpdateOpportunityDto {
  @IsString()
  title?: string;

  @IsNumber()
  amount?: number;

  @IsEnum(OpportunityStage)
  stage?: OpportunityStage;

  @IsDateString()
  expectedClose?: string;
}