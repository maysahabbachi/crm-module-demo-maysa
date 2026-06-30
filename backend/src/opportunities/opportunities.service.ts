import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateOpportunityDto, UpdateOpportunityDto } from './opportunity.dto';
import { OpportunityStage, ClientType } from '@prisma/client';

@Injectable()
export class OpportunitiesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateOpportunityDto) {
    return this.prisma.opportunity.create({ data: dto });
  }

  async findAll(query: { page?: string; limit?: string; stage?: OpportunityStage; clientType?: ClientType }) {
    const page = parseInt(query.page || '1', 10);
    const limit = parseInt(query.limit || '10', 10);
    const skip = (page - 1) * limit;

    const whereClause: any = {};
    if (query.stage) whereClause.stage = query.stage;
    if (query.clientType) whereClause.client = { type: query.clientType };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.opportunity.findMany({
        where: whereClause,
        include: { client: true },
        skip,
        take: limit,
        orderBy: { expectedClose: 'asc' },
      }),
      this.prisma.opportunity.count({ where: whereClause }),
    ]);

    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(now.getDate() - 30);

    // Dynamic processing mapping status flags cleanly
    const processedItems = items.map((item) => {
      const isClosed = item.stage === OpportunityStage.WON || item.stage === OpportunityStage.LOST;
      const isOverdue = !isClosed && new Date(item.expectedClose) < now;
      const isStale = !isClosed && new Date(item.lastActivityAt) < thirtyDaysAgo;

      return { ...item, isOverdue, isStale };
    });

    return { data: processedItems, meta: { total, page, limit, pages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const opp = await this.prisma.opportunity.findUnique({
      where: { id },
      include: { client: true },
    });
    if (!opp) throw new NotFoundException('Opportunity not found');
    return opp;
  }

  async update(id: string, dto: UpdateOpportunityDto) {
    return this.prisma.opportunity.update({
      where: { id },
      data: { ...dto, lastActivityAt: new Date() },
    });
  }

  async remove(id: string) {
    return this.prisma.opportunity.delete({ where: { id } });
  }

  async getPipelineStats() {
    const allOpp = await this.prisma.opportunity.findMany();
    
const activeStages: OpportunityStage[] = [
  OpportunityStage.PROSPECTING,
  OpportunityStage.QUALIFICATION,
  OpportunityStage.PROPOSAL,
  OpportunityStage.NEGOTIATION,
];    
    const totalPipelineValue = allOpp
      .filter(o => activeStages.includes(o.stage))
      .reduce((sum, o) => sum + o.amount, 0);

    const stageDistribution = Object.values(OpportunityStage).reduce((acc, stage) => {
      const stageOpps = allOpp.filter(o => o.stage === stage);
      acc[stage] = {
        count: stageOpps.length,
        value: stageOpps.reduce((sum, o) => sum + o.amount, 0)
      };
      return acc;
    }, {} as Record<string, { count: number; value: number }>);

    const wonCount = allOpp.filter(o => o.stage === OpportunityStage.WON).length;
    const lostCount = allOpp.filter(o => o.stage === OpportunityStage.LOST).length;
    const winRate = wonCount + lostCount > 0 ? (wonCount / (wonCount + lostCount)) * 100 : 0;

    return { totalPipelineValue, stageDistribution, winRate };
  }
}