import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    base: env.VITE_BASE_PATH || '/',
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:3005',
          changeOrigin: true,
        },
        '/socket.io': {
          target: 'http://127.0.0.1:3005',
          changeOrigin: true,
          ws: true,
        },
      },
    },
    build: {
      outDir: env.VITE_OUT_DIR ? path.resolve(__dirname, env.VITE_OUT_DIR) : 'dist',
      emptyOutDir: true,
    },
  };
});
