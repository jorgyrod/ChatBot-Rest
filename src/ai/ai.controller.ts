import { Controller, Post, Body, Delete, Param } from '@nestjs/common';
import { AiService } from './ai.service';

class ChatDto {
  sessionId!: string;
  message!: string;
}

@Controller('chat')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post()
  async chat(
    @Body() dto: ChatDto,
  ): Promise<{ response: string; sessionId: string }> {
    const response = await this.aiService.chat(dto.sessionId, dto.message);
    return { response, sessionId: dto.sessionId };
  }

  @Delete(':sessionId')
  clearSession(@Param('sessionId') sessionId: string): { message: string } {
    this.aiService.clearSession(sessionId);
    return { message: `Session ${sessionId} cleared` };
  }
}
