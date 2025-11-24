import type { UIMessage } from '../types';

export function createMockStreamResponse(chunks: string[]): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });

  // Create a mock Response-like object that works with ReadableStream
  const mockResponse = {
    ok: true,
    status: 200,
    statusText: 'OK',
    headers: new Headers({ 'Content-Type': 'text/event-stream' }),
    body: stream,
    text: async () => '',
    json: async () => ({}),
    arrayBuffer: async () => new ArrayBuffer(0),
    blob: async () => new Blob(),
    formData: async () => new FormData(),
    clone: () => mockResponse,
    bodyUsed: false,
    redirected: false,
    type: 'default' as ResponseType,
    url: '',
  } as Response;

  return mockResponse;
}

export function createOpenAIStreamChunks(content: string[]): string[] {
  const chunks: string[] = [];

  content.forEach((text, index) => {
    const chunk = {
      id: 'chatcmpl-test',
      object: 'chat.completion.chunk',
      created: Date.now(),
      model: 'gpt-3.5-turbo',
      choices: [
        {
          index: 0,
          delta: {
            content: text,
          },
          finish_reason: null,
        },
      ],
    };
    chunks.push(`data: ${JSON.stringify(chunk)}\n\n`);
  });

  chunks.push('data: [DONE]\n\n');
  return chunks;
}

export function createMockMessage(
  role: 'user' | 'assistant' | 'system',
  content: string,
  id: string = `msg-${Date.now()}`
): UIMessage {
  return {
    id,
    role,
    content,
    parts: [
      {
        type: 'text',
        text: content,
      },
    ],
    createdAt: new Date(),
  };
}

export function mockFetch(response: Response) {
  (global.fetch as jest.Mock).mockResolvedValueOnce(response);
}

export function mockFetchError(errorMessage: string, status: number = 500) {
  const errorResponse = new Response(errorMessage, {
    status,
    statusText: 'Error',
  });
  (global.fetch as jest.Mock).mockResolvedValueOnce(errorResponse);
}

export function createMockErrorResponse(status: number, message: string): Response {
  return new Response(message, {
    status,
    statusText: 'Error',
  });
}
