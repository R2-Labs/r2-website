// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.r2-labs.io',
  // Emit about.html, solutions.html, ... so existing URLs keep working.
  build: { format: 'file' },
  // GitHub Pages can only publish from the repo root or /docs
  outDir: './docs',
});
