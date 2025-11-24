import type { UIMessage, UIMessagePart, CreateUIMessage, Message } from '../types';
import { generateId } from './id';

export function createUIMessage(message: CreateUIMessage | string): UIMessage {
  const messageData = typeof message === 'string' 
    ? { role: 'user' as const, content: message }
    : message;

  const parts: UIMessagePart[] = [
    {
      type: 'text',
      text: messageData.content,
    },
  ];

  return {
    id: generateId(),
    role: messageData.role,
    content: messageData.content,
    parts,
    metadata: messageData.metadata,
    createdAt: new Date(),
  };
}

export function messageToOpenAIFormat(message: UIMessage): { role: 'system' | 'user' | 'assistant'; content: string } {
  return {
    role: message.role,
    content: message.content,
  };
}

export function createAssistantMessage(content: string, id?: string): UIMessage {
  const parts: UIMessagePart[] = [
    {
      type: 'text',
      text: content,
    },
  ];

  return {
    id: id || generateId(),
    role: 'assistant',
    content,
    parts,
    createdAt: new Date(),
  };
}