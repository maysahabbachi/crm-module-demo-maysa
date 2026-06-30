import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OpportunitiesModule } from './opportunities/opportunities.module';
import { ClientsModule } from './clients/clients.module';

@Module({
  imports: [ClientsModule, OpportunitiesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
