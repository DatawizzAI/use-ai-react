import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';
import { ReadableStream } from 'web-streams-polyfill';
import 'whatwg-fetch';

// Polyfill TextEncoder/TextDecoder/ReadableStream for jsdom
global.TextEncoder = TextEncoder as any;
global.TextDecoder = TextDecoder as any;
global.ReadableStream = ReadableStream as any;

// Mock fetch globally
global.fetch = jest.fn();
