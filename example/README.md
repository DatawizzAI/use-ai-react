# Examples - use-llm-react-hooks

This directory contains example applications demonstrating how to use `use-llm-react-hooks` in real React applications.

## Available Examples

### 📱 [Chat Example](./chat-example/)
A complete chat interface demonstrating the `useChat` hook with real-time streaming, API configuration, and error handling.

**Features:**
- Real-time streaming chat interface
- API key configuration panel
- OpenAI-compatible API support
- Error handling and status management
- Responsive design
- TypeScript support

## Running the Examples

### Prerequisites
1. **Build the main library first** (required for all examples):
   ```bash
   # From the project root directory
   npm install
   npm run build
   ```

2. **Navigate to the specific example**:
   ```bash
   cd example/chat-example
   ```

3. **Install example dependencies**:
   ```bash
   npm install
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** to `http://localhost:3000`

### Complete Setup Commands

```bash
# 1. Build the main library (from project root)
npm install
npm run build

# 2. Run the chat example
cd example/chat-example
npm install
npm run dev
```

## How Examples Work

### Library Consumption
Examples consume the library directly from the parent directory using:
```json
{
  "dependencies": {
    "use-llm-react-hooks": "file:../.."
  }
}
```

This means:
- ✅ Examples always use the latest local version of the library
- ✅ Changes to the library are immediately available after rebuilding
- ✅ Perfect for development and testing

### Development Workflow

1. **Make changes** to the library source code in `/src`
2. **Rebuild the library**: `npm run build`
3. **Restart the example** if it's running
4. **Test your changes** in the example app

## Example Structure

Each example follows this structure:
```
example-name/
├── package.json          # Dependencies (includes library reference)
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript config
├── index.html            # HTML entry point
├── src/
│   ├── main.tsx         # React app entry
│   ├── App.tsx          # Main app component
│   └── index.css        # Styles
└── README.md            # Example-specific instructions
```

## Creating New Examples

To create a new example:

1. **Create a new directory** in `/example/`
2. **Set up the basic React app structure** (similar to chat-example)
3. **Add library dependency**:
   ```json
   "use-llm-react-hooks": "file:../.."
   ```
4. **Build the main library** before testing
5. **Add documentation** in the example's README

## API Keys and Security

⚠️ **Security Notice**: All examples store API keys in localStorage for demonstration purposes only.

**For production applications**:
- Never expose API keys in client-side code
- Use server-side API proxies
- Implement proper authentication
- Consider rate limiting and usage monitoring

## Troubleshooting

### Common Issues

1. **"Cannot resolve 'use-llm-react-hooks'" error**
   - Solution: Build the main library first with `npm run build`

2. **"Module not found" errors**
   - Solution: Run `npm install` in both root and example directories

3. **TypeScript errors**
   - Solution: Ensure the main library builds without errors
   - Check that `dist/types` folder exists

4. **Stale library code**
   - Solution: Rebuild the library after making changes
   - Restart the example development server

### Debug Steps

1. **Check library build**:
   ```bash
   # From project root
   ls -la dist/
   # Should show: cjs/, esm/, types/
   ```

2. **Verify example installation**:
   ```bash
   # From example directory
   ls -la node_modules/use-llm-react-hooks/
   # Should show symlink to parent directory
   ```

3. **Check for TypeScript errors**:
   ```bash
   # From project root
   npm run typecheck
   ```

## Next Steps

- Explore the [chat example](./chat-example/) to understand the basic usage
- Read the [main documentation](../README.md) for full API reference
- Check [contributing guidelines](../CONTRIBUTING.md) for development info
- Review [project guidelines](../CLAUDE.md) for architecture details

## Need Help?

- Open an issue on the [GitHub repository](https://github.com/your-username/use-llm-react-hooks/issues)
- Check existing issues for similar problems
- Review the main project documentation