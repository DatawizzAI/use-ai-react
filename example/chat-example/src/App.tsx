import React, { useState, useMemo } from 'react'
import { useChat, LLMProvider } from 'use-llm-react-hooks'

function ChatInterface() {
  const [input, setInput] = useState('')
  const conversationId = useMemo(() => crypto.randomUUID(), [])
  const { messages, sendMessage, status, error, stop } = useChat()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && status !== 'streaming') {
      sendMessage(input.trim(), {
        body: {
          metadata: {
            conv_id: conversationId
          }
        }
      })
      setInput('')
    }
  }

  const isLoading = status === 'streaming' || status === 'submitted'

  return (
    <div className="chat-container">
      <header className="chat-header">
        <h1>Chat Example</h1>
        <p>Simple chat interface using use-llm-react-hooks</p>
        {error && (
          <div className="error-banner">
            <strong>Error:</strong> {error.message}
          </div>
        )}
      </header>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>Start a conversation by typing a message below.</p>
            <p className="hint">Make sure to set your OpenAI API key in the settings above.</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`message ${message.role}`}>
              <div className="message-role">{message.role}</div>
              <div className="message-content">
                {message.role === 'assistant' && message.content === '' && isLoading ? (
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                ) : (
                  message.content
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={isLoading}
          className="message-input"
        />
        <div className="input-actions">
          {isLoading ? (
            <button type="button" onClick={stop} className="stop-button">
              Stop
            </button>
          ) : (
            <button type="submit" disabled={!input.trim()} className="send-button">
              Send
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

function ApiKeySettings({ onSettingsChange }: { onSettingsChange: () => void }) {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openai-api-key') || '')
  const [baseURL, setBaseURL] = useState(() => localStorage.getItem('openai-base-url') || 'https://api.openai.com/v1')
  const [model, setModel] = useState(() => localStorage.getItem('openai-model') || 'gpt-3.5-turbo')
  const [isExpanded, setIsExpanded] = useState(!apiKey)

  const handleSave = () => {
    localStorage.setItem('openai-api-key', apiKey)
    localStorage.setItem('openai-base-url', baseURL)
    localStorage.setItem('openai-model', model)
    setIsExpanded(false)
    onSettingsChange()
  }

  return (
    <div className="api-settings">
      <button 
        onClick={() => setIsExpanded(!isExpanded)} 
        className="settings-toggle"
      >
        {isExpanded ? '▼' : '▶'} API Settings {apiKey ? '(Configured)' : '(Required)'}
      </button>
      
      {isExpanded && (
        <div className="settings-panel">
          <div className="setting-group">
            <label htmlFor="apiKey">OpenAI API Key:</label>
            <input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="setting-input"
            />
          </div>
          
          <div className="setting-group">
            <label htmlFor="baseURL">Base URL:</label>
            <input
              id="baseURL"
              type="text"
              value={baseURL}
              onChange={(e) => setBaseURL(e.target.value)}
              placeholder="https://api.openai.com/v1"
              className="setting-input"
            />
          </div>
          
          <div className="setting-group">
            <label htmlFor="model">Model:</label>
            <input
              id="model"
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="gpt-3.5-turbo"
              className="setting-input"
            />
          </div>
          
          <button onClick={handleSave} className="save-button">
            Save Settings
          </button>
          
          <p className="security-warning">
            ⚠️ <strong>Security Notice:</strong> API keys are stored in localStorage. 
            Only use this for testing. In production, API keys should be handled server-side.
          </p>
        </div>
      )}
    </div>
  )
}

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openai-api-key') || '')
  const [baseURL, setBaseURL] = useState(() => localStorage.getItem('openai-base-url') || 'https://api.openai.com/v1')
  const [model, setModel] = useState(() => localStorage.getItem('openai-model') || 'gpt-3.5-turbo')

  const handleSettingsChange = () => {
    setApiKey(localStorage.getItem('openai-api-key') || '')
    setBaseURL(localStorage.getItem('openai-base-url') || 'https://api.openai.com/v1')
    setModel(localStorage.getItem('openai-model') || 'gpt-3.5-turbo')
  }

  return (
    <div className="app">
      <ApiKeySettings onSettingsChange={handleSettingsChange} />
      <LLMProvider apiKey={apiKey} baseURL={baseURL} model={model}>
        <ChatInterface />
      </LLMProvider>
    </div>
  )
}

export default App