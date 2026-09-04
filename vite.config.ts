import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    port: 5173, // 3000 is used by the local Grafana container (Docker)
    host: '0.0.0.0',
  },
  plugins: [react()],
});
