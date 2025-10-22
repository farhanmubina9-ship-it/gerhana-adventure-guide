import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "localhost",
    port: 8080,
    hmr: { overlay: false }, // Disable HMR overlay
    open: true, // Auto open browser
  },
  optimizeDeps: {
    include: ['@react-three/fiber', '@react-three/drei', 'three'], // Pre-bundle 3D dependencies
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-deps': ['@react-three/fiber', '@react-three/drei', 'three'],
        },
      },
    },
  },
}));
