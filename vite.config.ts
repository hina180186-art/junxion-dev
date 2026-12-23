import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/design-reference/**', '**/audit/**'],
    },
  },
  build: {
    modulePreload: {
      resolveDependencies(_filename, deps) {
        return deps.filter(
          (dep) =>
            !dep.includes('vendor-3d') &&
            !dep.includes('Scene3D') &&
            !dep.includes('DeviceStack3D') &&
            !dep.includes('HeroDeviceShowcase3D') &&
            !dep.includes('HeroPropeller3D')
        );
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('preload-helper') ||
            id.includes('commonjsHelpers') ||
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (
            id.includes('node_modules/three') ||
            id.includes('node_modules/@react-three') ||
            id.includes('node_modules/three-stdlib') ||
            id.includes('node_modules/troika-') ||
            id.includes('node_modules/camera-controls') ||
            id.includes('node_modules/maath')
          ) {
            return 'vendor-3d';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          if (
            id.includes('node_modules/react-hook-form') ||
            id.includes('node_modules/@hookform/resolvers') ||
            id.includes('node_modules/zod')
          ) {
            return 'vendor-forms';
          }
        },
      },
    },
  },
});
