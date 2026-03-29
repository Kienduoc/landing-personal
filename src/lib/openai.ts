import OpenAI from 'openai';

// ─── Custom API Configuration ────────────────────────────────────────────────
// Endpoint: https://r24br77.9router.com/v1 (OpenAI-compatible proxy)
export const openai = new OpenAI({
  apiKey: 'sk-772a8dc7ad256dad-68j3p2-d577ca85',
  baseURL: 'https://r24br77.9router.com/v1',
  dangerouslyAllowBrowser: true, // Required for client-side browser integration
});

// Default model — uses whatever the proxy exposes as default
export const CHAT_MODEL = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini';
