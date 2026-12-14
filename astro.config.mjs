// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Preview build: plain static files for Cloudflare.
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
