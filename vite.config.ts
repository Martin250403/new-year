import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Copies the root `images/` folder into `dist/images/` on production builds
 * so original photos remain untouched in place and relative `./images/...` paths
 * work identically in both dev and static production hosting.
 */
function copyRootImagesPlugin() {
  return {
    name: 'copy-root-images',
    closeBundle() {
      const srcDir = path.resolve(__dirname, 'images');
      const destDir = path.resolve(__dirname, 'dist', 'images');
      if (!fs.existsSync(srcDir)) return;
      fs.cpSync(srcDir, destDir, { recursive: true });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), copyRootImagesPlugin()],
});
