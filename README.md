# use-llm-react-hooks

React hooks for building LLM-powered applications with direct OpenAI-compatible API access.

## Features

- 🔗 **Direct API Access**: No server proxy required - connect directly to OpenAI-compatible APIs from the browser
- 🎣 **React Hooks**: Clean, familiar API similar to Vercel AI SDK
- 🌊 **Streaming Support**: Real-time streaming responses with built-in state management
- 🔧 **TypeScript First**: Full TypeScript support with comprehensive type definitions
- 🎯 **OpenAI Compatible**: Works with OpenAI, Azure OpenAI, and other compatible APIs
- 🪶 **Lightweight**: Minimal dependencies, small bundle size

## Quick Start

### Installation

```bash
npm install use-llm-react-hooks
```

### Basic Usage

```tsx
import { useChat, LLMProvider } from 'use-llm-react-hooks'

function ChatApp() {
  return (
    <LLMProvider apiKey="your-api-key">
      <ChatInterface />
    </LLMProvider>
  )
}

function ChatInterface() {
  const { messages, sendMessage, status } = useChat()
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
    setInput('')
  }

  return (
    <div>
      <div>
        {messages.map((message) => (
          <div key={message.id} className={message.role}>
            {message.content}
          </div>
        ))}
      </div>
      
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={status === 'streaming'}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}
```

## API Reference

### `useChat(config?)`

The main hook for building chat interfaces.

#### Parameters

- `config.id?` - Unique chat identifier
- `config.messages?` - Initial messages
- `config.transport?` - API transport configuration
- `config.onFinish?` - Callback when message completes
- `config.onError?` - Error callback

#### Returns

- `messages` - Array of chat messages
- `sendMessage(message)` - Send a new message
- `status` - Current status: `'ready' | 'streaming' | 'error'`
- `error` - Error object if something went wrong
- `stop()` - Stop current streaming response
- `regenerate()` - Regenerate last message

### `LLMProvider`

Context provider for global API configuration.

```tsx
<LLMProvider 
  apiKey="your-api-key"
  baseURL="https://api.openai.com/v1"
>
  <App />
</LLMProvider>
```

### Transport Configuration

You can configure the API connection in two ways:

1. **Global via Provider** (recommended):
```tsx
<LLMProvider apiKey="sk-..." baseURL="https://api.openai.com/v1">
  <App />
</LLMProvider>
```

2. **Per Hook**:
```tsx
const { messages, sendMessage } = useChat({
  transport: {
    apiKey: 'sk-...',
    baseURL: 'https://api.openai.com/v1'
  }
})
```

## Example App

Check out the complete chat example in `/example/chat-example`:

```bash
cd example/chat-example
npm install
npm run dev
```

## OpenAI-Compatible APIs

This library works with any OpenAI-compatible API by setting the `baseURL`:

- **OpenAI**: `https://api.openai.com/v1`
- **Azure OpenAI**: `https://your-resource.openai.azure.com/openai/deployments/your-deployment`
- **Anthropic**: `https://api.anthropic.com/v1` (with compatibility layer)
- **Local APIs**: `http://localhost:8000/v1`

## Security Considerations

⚠️ **Important Security Notes**:

- This library makes API calls directly from the browser
- API keys are exposed to client-side code
- Only use this approach when appropriate for your security model

### When to Use This Library

✅ **Good for**:
- Internal tools and admin interfaces
- Development and prototyping
- Applications where users provide their own API keys
- Controlled environments where client-side API keys are acceptable

❌ **Avoid for**:
- Public-facing production applications
- Applications handling sensitive data
- When API costs need to be controlled server-side

### Recommendations

For production applications, consider:
- Using server-side API proxies
- Implementing user authentication
- Rate limiting and usage monitoring
- API key rotation strategies

## Development

### Build from Source

```bash
git clone https://github.com/your-username/use-llm-react-hooks.git
cd use-llm-react-hooks
npm install
npm run build
```

### Run Example

```bash
npm run build              # Build the library first
cd example/chat-example
npm install
npm run dev
```

### Available Scripts

- `npm run build` - Build all formats (CJS, ESM, types)
- `npm run dev` - TypeScript watch mode
- `npm run test` - Run tests
- `npm run lint` - Check code style
- `npm run typecheck` - Check TypeScript

## TypeScript Support

This library is built with TypeScript and provides comprehensive type definitions:

```tsx
import type { 
  UseChatConfig, 
  UseChatReturn,
  UIMessage,
  ChatStatus 
} from 'use-llm-react-hooks'
```

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

MIT