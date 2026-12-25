import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

// Alamat website diisi otomatis oleh Vercel saat build, jadi tidak perlu diketik manual.
const alamat = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:4173';

export default defineConfig({
  plugins: [reactRouter()],
  define: { __ALAMAT__: JSON.stringify(alamat) },
});
