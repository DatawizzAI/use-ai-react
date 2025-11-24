# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
Open-source NPM package providing React hooks for LLM-powered applications with direct OpenAI-compatible API access. Key differentiator from Vercel AI SDK: enables direct browser-to-API communication without requiring a server proxy.

## Core Architecture

### Three-Layer Design
1. **Hooks Layer** (`src/hooks/`): React hooks exposing high-level APIs (currently `useChat`)
2. **Transport Layer** (`src/transports/`): API communication with streaming support (`OpenAITransport`)
3. **Context Layer** (`src/providers/`): Optional global configuration via `LLMProvider`

### Key Implementation Details

**useChat Hook** (`src/hooks/useChat.ts`):
- Manages chat state with `useState` for messages, status, and errors
- Uses `useRef` for `abortControllerRef` (streaming control) and `currentAssistantMessageRef` (in-progress message)
- Transport initialization via `useMemo` - checks hook config first, falls back to context
- Status flow: `ready` → `submitted` → `streaming` → `ready` or `error`
- Streaming: Uses async generator from transport's `parseStreamResponse()`, updates message incrementally
- Error handling: Removes incomplete assistant message on error, preserves user message

**OpenAI Transport** (`src/transports/openai.ts`):
- Class-based implementation with `sendMessages()` and `parseStreamResponse()` methods
- `parseStreamResponse()`: Async generator that reads SSE stream, handles buffer management for incomplete lines
- Parses OpenAI's `data: {...}` format, yields content deltas from `choices[0].delta.content`
- Stops on `data: [DONE]` marker

**Message System** (`src/utils/message.ts`):
- `UIMessage` extends `Message` with `parts[]` array (supports future tool calls, multi-part messages)
- Currently only uses single `text` part, but structure supports tool calls and data parts
- `createUIMessage()`: Converts string or `CreateUIMessage` to full `UIMessage` with ID and timestamp
- `messageToOpenAIFormat()`: Maps `UIMessage` to OpenAI API format

**Context Provider** (`src/providers/LLMProvider.tsx`):
- Simple context wrapper for global `apiKey`, `baseURL`, `model`
- Hooks can override context values with local config
- Context is optional - hooks work standalone if transport config provided

## Development Commands

### Build
```bash
npm run build              # Full build: types + CJS + ESM
npm run build:clean        # Clean dist/
npm run build:types        # TypeScript declarations only
npm run build:cjs          # CommonJS build
npm run build:esm          # ES modules build
```

### Development
```bash
npm run dev                # TypeScript watch mode
npm run typecheck          # Type checking without emit
npm run lint               # ESLint check
npm run lint:fix           # Auto-fix linting issues
```

### Testing
```bash
npm test                   # Run Jest tests
npm run test:watch         # Watch mode
```
Tests located in `src/**/__tests__/**/*.test.(ts|tsx)` using Jest + ts-jest with jsdom environment.

### Publishing
```bash
npm run prepublishOnly     # Runs automatically before npm publish
```

## Build Configuration

**Output Formats** (package.json exports):
- Types: `dist/types/index.d.ts`
- ESM: `dist/esm/index.js`
- CJS: `dist/cjs/index.js`

**TypeScript Configs**:
- `tsconfig.json`: Base config for development
- `tsconfig.build.json`: Build-specific, extends base, excludes tests and examples

## Design Principles

### Vercel AI SDK API Compatibility
Maintain similar API surface to Vercel AI SDK's `useChat`:
- Similar parameter names (`messages`, `onFinish`, `onError`, etc.)
- Similar return values (`sendMessage`, `stop`, `regenerate`, status, etc.)
- Document differences in README

### Transport Interface Pattern
All transports should implement:
- `sendMessages(messages, options)`: Returns `Response` object
- `parseStreamResponse(response)`: Async generator yielding content strings
- Constructor accepting config with `apiKey`, `baseURL`, optional `model`

### Hook Patterns
- Use `useCallback` for all exposed functions (prevents unnecessary re-renders)
- Use `useMemo` for transport initialization
- Use `useRef` for values that shouldn't trigger re-renders (abort controllers, in-progress state)
- Support both context-based and direct configuration

### State Management
- Messages array is source of truth
- Current streaming message kept in ref until complete
- Status transitions explicit and predictable
- Errors preserved in state, clearable via `clearError()`

## Adding New Features

### New Hook
1. Create in `src/hooks/[hookName].ts`
2. Define types in `src/types/index.ts` (config interface, return interface)
3. Export from `src/index.ts`
4. Follow `useChat` patterns: useCallback for functions, useMemo for expensive computations
5. Add tests in `src/hooks/__tests__/[hookName].test.ts`

### New Transport
1. Create class in `src/transports/[provider].ts`
2. Implement `sendMessages()` and `parseStreamResponse()`
3. Add config interface in `src/types/index.ts`
4. Handle provider-specific streaming format in `parseStreamResponse()`
5. Export from `src/index.ts` if public API

### Extending Message System
- `UIMessagePart.type` supports: `'text' | 'tool-call' | 'tool-result' | 'data'`
- To add tool call support: populate `toolCall` field in parts array, update rendering logic
- `addToolResult()` and `onToolCall` hooks exist but currently unimplemented

## Security Notes
- API keys exposed in browser - document risks in README
- Target use cases: internal tools, dev/prototyping, user-provided keys
- Not recommended for public production apps with shared API keys
- No built-in rate limiting or usage tracking

## Example Application
Working example in `example/chat-example/`:
```bash
cd example/chat-example
npm install
npm run dev
```
Example demonstrates basic chat interface with streaming responses.
