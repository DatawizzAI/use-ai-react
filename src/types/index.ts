export interface Message {
  id: string;
  role: 'system' | 'user' | 'assistant';
  content: string;
  metadata?: Record<string, unknown>;
  createdAt?: Date;
}

export interface UIMessage extends Message {
  parts: UIMessagePart[];
}

export interface UIMessagePart {
  type: 'text' | 'tool-call' | 'tool-result' | 'data';
  text?: string;
  toolCall?: ToolCall;
  toolResult?: ToolResult;
  data?: unknown;
}

export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

export interface ToolResult {
  id: string;
  result: unknown;
}

export interface CreateUIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  metadata?: Record<string, unknown>;
}

export type ChatStatus = 'ready' | 'submitted' | 'streaming' | 'error';

export interface ChatRequestOptions {
  headers?: Record<string, string> | Headers;
  body?: Record<string, unknown>;
  data?: unknown;
}

export interface OpenAITransportConfig {
  apiKey: string;
  baseURL?: string;
  model?: string;
}

export interface UseChatConfig {
  id?: string;
  messages?: UIMessage[];
  transport?: OpenAITransportConfig;
  onToolCall?: (options: { toolCall: ToolCall }) => void | Promise<void>;
  sendAutomaticallyWhen?: (options: { messages: UIMessage[] }) => boolean | Promise<boolean>;
  onFinish?: (options: { message: UIMessage }) => void;
  onError?: (error: Error) => void;
  onData?: (data: unknown) => void;
  experimental_throttle?: number;
  resume?: boolean;
}

export interface UseChatReturn {
  id: string;
  messages: UIMessage[];
  status: ChatStatus;
  error: Error | undefined;
  sendMessage: (message: CreateUIMessage | string, options?: ChatRequestOptions) => void;
  regenerate: (options?: { messageId?: string }) => void;
  stop: () => void;
  clearError: () => void;
  resumeStream: () => void;
  addToolResult: (options: { tool: string; toolCallId: string; output: unknown }) => void;
  setMessages: (messages: UIMessage[] | ((messages: UIMessage[]) => UIMessage[])) => void;
}

export interface OpenAIChatCompletionRequest {
  model: string;
  messages: Array<{
    role: 'system' | 'user' | 'assistant';
    content: string;
  }>;
  stream?: boolean;
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  metadata?: Record<string, unknown>;
}

export interface OpenAIChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: 'assistant';
      content: string;
    };
    finish_reason: string | null;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface OpenAIChatCompletionStreamChunk {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    delta: {
      role?: 'assistant';
      content?: string;
    };
    finish_reason: string | null;
  }>;
}

export interface LLMContextValue {
  apiKey?: string;
  baseURL?: string;
  model?: string;
}