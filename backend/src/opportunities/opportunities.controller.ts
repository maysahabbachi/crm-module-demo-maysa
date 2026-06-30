import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { OpportunitiesService } from './opportunities.service';
import { CreateOpportunityDto, UpdateOpportunityDto } from './opportunity.dto';
import { OpportunityStage, ClientType } from '@prisma/client';

@Controller('opportunities')
export class OpportunitiesController {
  constructor(private readonly service: OpportunitiesService) {}

  @Get('stats/pipeline')
  getStats() {
    return this.service.getPipelineStats();
  }

  @Post()
  create(@Body() dto: CreateOpportunityDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('stage') stage?: OpportunityStage,
    @Query('clientType') clientType?: ClientType,
  ) {
    return this.service.findAll({ page, limit, stage, clientType });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateOpportunityDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}