export type ClientType = 'COMPANY' | 'INDIVIDUAL';

export type OpportunityStage = 
  | 'PROSPECTING' 
  | 'QUALIFICATION' 
  | 'PROPOSAL' 
  | 'NEGOTIATION' 
  | 'WON' 
  | 'LOST';

export interface Client {
  id: string;
  type: ClientType;
  email: string;
  phone?: string;
  companyName?: string;
  siret?: string;
  industry?: string;
  firstName?: string;
  lastName?: string;
}

export interface Opportunity {
  id: string;
  title: string;
  amount: number;
  stage: OpportunityStage;
  expectedClose: string;
  lastActivityAt: string;
  clientId: string;
  client: Client;
  isOverdue: boolean; 
  isStale: boolean;   
}

export interface PipelineStats {
  totalPipelineValue: number;
  winRate: number;
  stageDistribution: Record<OpportunityStage, { count: number; value: number }>;
}