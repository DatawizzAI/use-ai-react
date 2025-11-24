import React, { createContext, useContext, ReactNode } from 'react';
import type { LLMContextValue } from '../types';

const LLMContext = createContext<LLMContextValue | undefined>(undefined);

export interface LLMProviderProps {
  children: ReactNode;
  apiKey?: string;
  baseURL?: string;
  model?: string;
}

export function LLMProvider({ children, apiKey, baseURL, model }: LLMProviderProps) {
  const value: LLMContextValue = {
    apiKey,
    baseURL,
    model,
  };

  return <LLMContext.Provider value={value}>{children}</LLMContext.Provider>;
}

export function useLLMContext(): LLMContextValue | undefined {
  return useContext(LLMContext);
}