# Contributing to use-llm-react-hooks

Thank you for your interest in contributing to `use-llm-react-hooks`! This document provides guidelines and information for contributors.

## Table of Contents
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development Scripts](#development-scripts)
- [Development Workflow](#development-workflow)
- [Adding New Features](#adding-new-features)
- [Testing Guidelines](#testing-guidelines)
- [Code Standards](#code-standards)
- [Pull Request Process](#pull-request-process)

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Basic knowledge of React hooks
- Familiarity with TypeScript
- Understanding of LLM APIs (OpenAI, etc.)

### Setup
1. Fork and clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development mode:
   ```bash
   npm run dev
   ```

## Project Structure

```
use-llm-react-hooks/
├── src/                    # Source code
│   ├── hooks/              # React hooks implementations
│   │   └── useChat.ts      # Main chat hook
│   ├── providers/          # React context providers
│   │   └── LLMProvider.tsx # Global configuration provider
│   ├── transports/         # API transport layer
│   │   └── openai.ts       # OpenAI API implementation
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # All type exports
│   ├── utils/              # Utility functions
│   │   ├── id.ts           # ID generation utilities
│   │   └── message.ts      # Message processing utilities
│   └── index.ts            # Main package exports
├── dist/                   # Build output (generated)
│   ├── cjs/               # CommonJS build
│   ├── esm/               # ES Modules build
│   └── types/             # TypeScript declarations
├── package.json           # Package configuration
├── tsconfig.json          # TypeScript configuration
├── .eslintrc.js          # ESLint configuration
├── jest.config.js        # Jest testing configuration
├── CLAUDE.md             # Detailed project guidelines
└── CONTRIBUTING.md       # This file
```

## Development Scripts

### Essential Scripts
```bash
# Development
npm run dev                 # TypeScript watch mode for development
npm run typecheck          # Check types without building
npm run lint               # Check code style and potential issues
npm run lint:fix           # Fix auto-fixable linting issues

# Building
npm run build              # Full production build (all formats)
npm run build:clean        # Clean the dist directory
npm run build:types        # Build TypeScript declarations only
npm run build:cjs          # Build CommonJS version only
npm run build:esm          # Build ES Modules version only

# Testing
npm test                   # Run all tests
npm run test:watch         # Run tests in watch mode

# Publishing
npm run prepublishOnly     # Runs automatically before publishing
```

### Script Details

#### `npm run dev`
- Starts TypeScript compiler in watch mode
- Automatically recompiles on file changes
- Best for active development
- Does not generate dist files (for that, use `npm run build`)

#### `npm run build`
- Cleans previous build
- Generates TypeScript declarations
- Builds CommonJS and ES Module versions
- Required before publishing
- Output goes to `dist/` directory

#### `npm run typecheck`
- Validates TypeScript without generating files
- Faster than full build for type checking
- Run this before committing

## Development Workflow

### Daily Development
1. **Start development mode**: `npm run dev`
2. **Make changes** to source files in `src/`
3. **Check types frequently**: `npm run typecheck`
4. **Test your changes**: `npm test`
5. **Lint before committing**: `npm run lint:fix`

### Before Committing
```bash
npm run typecheck          # Ensure no type errors
npm run lint              # Check for style issues
npm test                  # Run tests
npm run build             # Ensure it builds successfully
```

### File Watching
The `npm run dev` command watches these directories:
- `src/**/*.ts`
- `src/**/*.tsx`

Changes trigger automatic recompilation.

## Adding New Features

### Adding a New Hook

1. **Create the hook file** in `src/hooks/`
   ```typescript
   // src/hooks/useNewHook.ts
   export function useNewHook(config?: NewHookConfig): NewHookReturn {
     // Implementation
   }
   ```

2. **Add TypeScript types** in `src/types/index.ts`
   ```typescript
   export interface NewHookConfig {
     // Configuration options
   }
   
   export interface NewHookReturn {
     // Return value interface
   }
   ```

3. **Export from main index** in `src/index.ts`
   ```typescript
   export { useNewHook } from './hooks/useNewHook';
   export type { NewHookConfig, NewHookReturn } from './types';
   ```

4. **Add tests** in `src/hooks/__tests__/useNewHook.test.ts`

5. **Update documentation** as needed

### Adding a New Transport

1. **Create transport class** in `src/transports/`
   ```typescript
   // src/transports/newProvider.ts
   export class NewProviderTransport {
     // Implementation following existing patterns
   }
   ```

2. **Add configuration types** in `src/types/index.ts`

3. **Test thoroughly** with both streaming and non-streaming

4. **Document configuration options**

### Key Patterns to Follow

- **Error Handling**: Always provide meaningful error messages
- **TypeScript**: Full type coverage, no `any` types
- **React Patterns**: Follow hooks best practices
- **Performance**: Use `useCallback` and `useMemo` appropriately
- **Cleanup**: Always clean up subscriptions and abort controllers

## Testing Guidelines

### Test Structure
```bash
src/
├── hooks/
│   ├── __tests__/
│   │   └── useChat.test.ts
│   └── useChat.ts
└── transports/
    ├── __tests__/
    │   └── openai.test.ts
    └── openai.ts
```

### Testing Requirements
- **Unit tests** for all hooks
- **Integration tests** for transport layer
- **Error scenario testing**
- **Async behavior testing** (streaming, etc.)
- **Cleanup testing** (abort controllers, etc.)

### Running Tests
```bash
npm test                   # Run all tests once
npm run test:watch         # Run tests in watch mode
```

## Code Standards

### TypeScript Standards
- **Strict mode enabled** - no implicit any, strict null checks
- **Explicit return types** for all public functions
- **Interface over type** for extensible definitions
- **Proper generics** usage where applicable

### React Standards
- **Hooks rules** - follow all rules of hooks
- **useCallback/useMemo** - use for performance optimization
- **Proper cleanup** - always clean up in useEffect
- **Error boundaries** - consider error scenarios

### Code Style
- **ESLint configuration** - must pass linting
- **Consistent naming** - camelCase for variables, PascalCase for types
- **Clear function names** - descriptive and purposeful
- **Small functions** - single responsibility principle

### Import/Export Standards
```typescript
// ✅ Good - Named exports
export { useChat } from './hooks/useChat';
export type { UseChatConfig } from './types';

// ❌ Avoid - Default exports for main APIs
export default useChat;
```

## Pull Request Process

### Before Creating PR
1. **Ensure all tests pass**: `npm test`
2. **Check types**: `npm run typecheck`
3. **Lint your code**: `npm run lint:fix`
4. **Build successfully**: `npm run build`
5. **Test locally** in a real React project if possible

### PR Requirements
- **Clear description** of changes
- **Tests included** for new functionality
- **Types updated** if adding new APIs
- **Documentation updated** if needed
- **No breaking changes** unless discussed

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests added/updated
- [ ] All tests pass
- [ ] Manually tested

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] TypeScript types updated
- [ ] Documentation updated if needed
```

## Important Notes

### Security Considerations
- **Never commit API keys** or secrets
- **Document security implications** of browser-side API usage
- **Validate user inputs** appropriately

### Performance Considerations
- **Monitor bundle size** - keep dependencies minimal
- **Optimize re-renders** - use React performance patterns
- **Stream handling** - efficient parsing and cleanup

### Compatibility
- **React 16.8+** - hooks require this minimum version
- **TypeScript 4.9+** - for proper type support
- **Modern browsers** - ES2018+ features used

## Getting Help

- **Read CLAUDE.md** for detailed project guidelines
- **Check existing issues** before creating new ones
- **Ask questions** in issues or discussions
- **Review existing code** to understand patterns

## Questions?

Feel free to open an issue for any questions about contributing. We appreciate your interest in making this project better!