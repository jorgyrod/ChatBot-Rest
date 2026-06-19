import { Injectable } from '@nestjs/common';
import Anthropic from '@anthropic-ai/sdk';

type Message = { role: 'user' | 'assistant'; content: string };

@Injectable()
export class AiService {
  private client: Anthropic;
  private sessions = new Map<string, Message[]>();

  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY!,
    });
  }

  async chat(sessionId: string, userMessage: string): Promise<string> {
    // Obtener o crear historial de la sesión
    if (!this.sessions.has(sessionId)) {
      this.sessions.set(sessionId, []);
    }

    const history = this.sessions.get(sessionId)!;

    // Agregar el mensaje del usuario al historial
    history.push({ role: 'user', content: userMessage });

    //Llamar a Claude con el historial completo

    //Version Streaming

    /*const stream = this.client.messages.stream({
      model: 'claude-sonnet-4-5',
      max_tokens: 1000,
      messages: [{ role: 'user', content: 'Explica RAG en detalle' }],
    });

    //Imprimir cada chunk a medida que llega
    for await (const chunk of stream) {
      if (
        chunk.type === 'content_block_delta' &&
        chunk.delta.type === 'text_delta'
      ) {
        process.stdout.write(chunk.delta.text);
      }
    }

    const finalMessage = await stream.finalMessage();

    console.log('\nMensaje final completo:', finalMessage);
    console.log('\nTokens:', finalMessage.usage);*/

    //Version message-based
    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1000,
      system: 'Eres un asistente especializado en documentos fiduciarios.',
      messages: history,
    });

    const assistantMessage = response.content
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('');

    //Guardar respuesta en historial
    history.push({ role: 'assistant', content: assistantMessage });

    return assistantMessage;
  }

  clearSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }
}
