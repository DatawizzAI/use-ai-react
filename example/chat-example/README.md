# Chat Example - use-llm-react-hooks

A minimal React chat application demonstrating the `useChat` hook from `use-llm-react-hooks`.

## Features

- 💬 **Simple chat interface** with user and assistant messages
- 🔄 **Real-time streaming** responses from OpenAI-compatible APIs
- ⚙️ **Configurable API settings** (API key and base URL)
- 🛑 **Stop streaming** capability
- 📱 **Responsive design** that works on mobile
- ⚡ **Minimal dependencies** - just React, Vite, and the library

## Quick Start

1. **Navigate to the example directory:**
   ```bash
   cd example/chat-example
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser** to `http://localhost:3000`

5. **Configure your API key** using the settings panel at the top

6. **Start chatting!**

## Configuration

### API Settings

The app includes a collapsible settings panel where you can configure:

- **OpenAI API Key**: Your API key (starts with `sk-...`)
- **Base URL**: The API endpoint (defaults to `https://api.openai.com/v1`)

Settings are stored in localStorage for convenience.

### OpenAI-Compatible APIs

This example works with any OpenAI-compatible API by changing the base URL:

- **OpenAI**: `https://api.openai.com/v1`
- **Azure OpenAI**: `https://your-resource.openai.azure.com/openai/deployments/your-deployment`
- **Other providers**: Check their documentation for the correct endpoint

## Security Notice

⚠️ **Important**: This example stores API keys in localStorage for demonstration purposes only. In production applications:

- Never expose API keys in client-side code
- Use server-side proxies to handle API requests
- Implement proper authentication and authorization

## Code Structure

```
src/
├── App.tsx          # Main app component with API settings and chat
├── main.tsx         # React app entry point
└── index.css        # Styles for the chat interface
```

### Key Components

- **`ApiKeySettings`**: Collapsible panel for configuring API credentials
- **`ChatInterface`**: Main chat UI using the `useChat` hook
- **`LLMProvider`**: Context provider for global API configuration

## Using the useChat Hook

The example demonstrates key features of the `useChat` hook:

```tsx
const { 
  messages,      // Array of chat messages
  sendMessage,   // Function to send a new message
  status,        // Current status: 'ready', 'streaming', etc.
  error,         // Error object if something went wrong
  stop           // Function to stop streaming
} = useChat()
```

## Available Scripts

- **`npm run dev`**: Start development server
- **`npm run build`**: Build for production
- **`npm run preview`**: Preview production build

## Customization

### Styling

The app uses vanilla CSS with CSS variables for easy customization. Key classes:

- `.chat-container`: Main chat layout
- `.message.user` / `.message.assistant`: Message styling
- `.typing-indicator`: Loading animation

### Adding Features

You can extend this example by:

- Adding message history persistence
- Implementing user authentication
- Adding file upload capabilities
- Supporting different AI models
- Adding conversation management

### Using Different Models

The library uses `gpt-3.5-turbo` by default. The model is configured in the transport implementation and will be made configurable in future versions.

## Troubleshooting

### Common Issues

1. **"No transport configured" error**: Make sure to set your API key in the settings
2. **Network errors**: Check your API key and base URL are correct
3. **CORS errors**: Some APIs require server-side proxying

### Debug Mode

You can enable debug logging by opening browser dev tools and checking the console for detailed error messages.

## Next Steps

- Check out the [main documentation](../../README.md) for more hook options
- Explore the [source code](../../src/) to understand the implementation
- Build your own chat application using this as a starting point

## Need Help?

- Open an issue on the [GitHub repository](https://github.com/your-username/use-llm-react-hooks/issues)
- Check the [contributing guidelines](../../CONTRIBUTING.md)
- Review the [project guidelines](../../CLAUDE.md)