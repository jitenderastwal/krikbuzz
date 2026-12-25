import { defineConfig } from '@neon/config/v1';

// Neon Functions deploy config for the Krikbuzz backend.
// Deploy with:  neon deploy --env .env
// DATABASE_URL and other branch variables are injected automatically at runtime.
export default defineConfig({
  functions: {
    // Slug matches the existing deployed function URL (...-krikbuzz.compute...).
    krikbuzz: {
      name: 'Krikbuzz API',
      source: './apps/server/src/neon-entry.ts',
      env: {
        NODE_ENV: { value: 'production', required: true, type: 'config' },
        JWT_SECRET: { value: process.env.JWT_SECRET, required: true },
        CORS_ORIGINS: {
          value: process.env.CORS_ORIGINS ?? 'https://krikbuzz.vercel.app',
          required: true,
          type: 'config',
        },
        GROQ_API_KEY: { value: process.env.GROQ_API_KEY, required: false },
        GEMINI_API_KEY: { value: process.env.GEMINI_API_KEY, required: false },
        VAPID_PUBLIC_KEY: { value: process.env.VAPID_PUBLIC_KEY, required: false },
        VAPID_PRIVATE_KEY: { value: process.env.VAPID_PRIVATE_KEY, required: false },
        VAPID_SUBJECT: {
          value: process.env.VAPID_SUBJECT ?? 'mailto:admin@example.com',
          required: false,
          type: 'config',
        },
      },
    },
  },
});
