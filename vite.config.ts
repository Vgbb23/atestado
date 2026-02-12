import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const fruitfyHeaders: Record<string, string> = {
      'Authorization': `Bearer ${env.FRUITFY_API_TOKEN}`,
      'Store-Id': env.FRUITFY_STORE_ID || '',
      'Accept': 'application/json',
    };
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        proxy: {
          '/api/pix': {
            target: 'https://api.fruitfy.io',
            changeOrigin: true,
            secure: true,
            headers: fruitfyHeaders,
          },
          '/api/order': {
            target: 'https://api.fruitfy.io',
            changeOrigin: true,
            secure: true,
            headers: fruitfyHeaders,
          },
        },
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.FRUITFY_PRODUCT_ID': JSON.stringify(env.FRUITFY_PRODUCT_ID),
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
