import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AiController } from './ai/ai.controller';
import { AiService } from './ai/ai.service';
import { AppService } from './app.service';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, AiController],
  providers: [AppService, AiService],
})
export class AppModule {}
