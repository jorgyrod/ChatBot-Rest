# Chatbot Service IA

## Description

REST API service that implements a conversational chatbot powered by Anthropic's Claude model (claude-sonnet-4-5), built with NestJS. Supports multi-turn conversations through session management.

## Prerequisites

- Node.js >= 18
- npm >= 9
- Anthropic API key

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the project root:

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

## Running the app

```bash
# Development (watch mode)
npm run start:dev

# Production
npm run build
npm run start:prod
```

The server starts on `http://localhost:3000` by default.

## API Endpoints

### POST /chat

Send a message and get a response. Conversations are maintained per `sessionId`.

**Request body:**

```json
{
  "sessionId": "user-123",
  "message": "¿Qué es un fideicomiso?"
}
```

**Response:**

```json
{
  "response": "Un fideicomiso es...",
  "sessionId": "user-123"
}
```

### DELETE /chat/:sessionId

Clear the conversation history for a session.

**Response:**

```json
{
  "message": "Session user-123 cleared"
}
```

## Running tests

```bash
# Unit tests
npm run test

# e2e tests
npm run test:e2e

# Coverage
npm run test:cov
```
