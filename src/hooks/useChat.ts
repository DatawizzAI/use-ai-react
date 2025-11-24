import { useState, useRef, useCallback, useMemo } from 'react';
import type {
  UseChatConfig,
  UseChatReturn,
  UIMessage,
  ChatStatus,
  CreateUIMessage,
  ChatRequestOptions,
  OpenAITransportConfig,
} from '../types';
import { OpenAITransport } from '../transports/openai';
import { createUIMessage, createAssistantMessage } from '../utils/message';
import { generateId } from '../utils/id';
import { useLLMContext } from '../providers/LLMProvider';

export function useChat(config?: UseChatConfig): UseChatReturn {
  const contextConfig = useLLMContext();
  const [id] = useState(config?.id || generateId());
  const [messages, setMessages] = useState<UIMessage[]>(config?.messages || []);
  const [status, setStatus] = useState<ChatStatus>('ready');
  const [error, setError] = useState<Error | undefined>();
  
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentAssistantMessageRef = useRef<UIMessage | null>(null);

  const transport = useMemo(() => {
    let transportConfig: OpenAITransportConfig | undefined;

    if (config?.transport) {
      transportConfig = config.transport;
    } else if (contextConfig?.apiKey) {
      transportConfig = {
        apiKey: contextConfig.apiKey,
        baseURL: contextConfig.baseURL || 'https://api.openai.com/v1',
        model: contextConfig.model,
      };
    }

    if (!transportConfig || !transportConfig.apiKey) {
      return null;
    }

    return new OpenAITransport(transportConfig);
  }, [config?.transport, contextConfig]);

  const clearError = useCallback(() => {
    setError(undefined);
  }, []);

  const stop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setStatus('ready');
  }, []);

  const sendMessage = useCallback(
    async (message: CreateUIMessage | string, options?: ChatRequestOptions) => {
      if (!transport) {
        const error = new Error('No transport configured. Please provide transport config or use LLMProvider.');
        setError(error);
        config?.onError?.(error);
        return;
      }

      if (status === 'streaming') {
        return;
      }

      const newMessage = createUIMessage(message);
      const updatedMessages = [...messages, newMessage];
      
      setMessages(updatedMessages);
      setStatus('submitted');
      setError(undefined);

      const assistantMessage = createAssistantMessage('');
      currentAssistantMessageRef.current = assistantMessage;
      
      setMessages(prev => [...prev, assistantMessage]);
      setStatus('streaming');

      abortControllerRef.current = new AbortController();

      try {
        const response = await transport.sendMessages(updatedMessages, options);
        
        let fullContent = '';
        
        for await (const chunk of transport.parseStreamResponse(response)) {
          if (abortControllerRef.current?.signal.aborted) {
            break;
          }

          fullContent += chunk;
          
          const updatedAssistantMessage = createAssistantMessage(fullContent, assistantMessage.id);
          currentAssistantMessageRef.current = updatedAssistantMessage;
          
          setMessages(prev => {
            const newMessages = [...prev];
            const lastIndex = newMessages.length - 1;
            if (newMessages[lastIndex]?.role === 'assistant') {
              newMessages[lastIndex] = updatedAssistantMessage;
            }
            return newMessages;
          });

          if (config?.experimental_throttle) {
            await new Promise(resolve => setTimeout(resolve, config.experimental_throttle));
          }
        }

        if (!abortControllerRef.current?.signal.aborted && currentAssistantMessageRef.current) {
          config?.onFinish?.({ message: currentAssistantMessageRef.current });
        }

        setStatus('ready');
      } catch (err) {
        if (abortControllerRef.current?.signal.aborted) {
          setStatus('ready');
          return;
        }

        const error = err instanceof Error ? err : new Error('Unknown error occurred');
        setError(error);
        setStatus('error');
        config?.onError?.(error);

        setMessages(prev => prev.slice(0, -1));
      } finally {
        abortControllerRef.current = null;
        currentAssistantMessageRef.current = null;
      }
    },
    [transport, messages, status, config],
  );

  const regenerate = useCallback(
    (options?: { messageId?: string }) => {
      if (!transport) {
        const error = new Error('No transport configured. Please provide transport config or use LLMProvider.');
        setError(error);
        config?.onError?.(error);
        return;
      }

      let messagesToRegenerate = messages;
      
      if (options?.messageId) {
        const messageIndex = messages.findIndex(m => m.id === options.messageId);
        if (messageIndex === -1) return;
        messagesToRegenerate = messages.slice(0, messageIndex);
      } else {
        const lastAssistantIndex = messages.map((m, i) => m.role === 'assistant' ? i : -1).filter(i => i !== -1).pop() ?? -1;
        if (lastAssistantIndex === -1) return;
        messagesToRegenerate = messages.slice(0, lastAssistantIndex);
      }

      const lastUserMessage = [...messagesToRegenerate].reverse().find((m: UIMessage) => m.role === 'user');
      if (!lastUserMessage) return;

      setMessages(messagesToRegenerate);
      sendMessage(lastUserMessage);
    },
    [messages, sendMessage, transport, config],
  );

  const resumeStream = useCallback(() => {
  }, []);

  const addToolResult = useCallback(
    (options: { tool: string; toolCallId: string; output: unknown }) => {
    },
    [],
  );

  const setMessagesCallback = useCallback(
    (messagesOrUpdater: UIMessage[] | ((messages: UIMessage[]) => UIMessage[])) => {
      setMessages(typeof messagesOrUpdater === 'function' ? messagesOrUpdater : messagesOrUpdater);
    },
    [],
  );

  return {
    id,
    messages,
    status,
    error,
    sendMessage,
    regenerate,
    stop,
    clearError,
    resumeStream,
    addToolResult,
    setMessages: setMessagesCallback,
  };
}