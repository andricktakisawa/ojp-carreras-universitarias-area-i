import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  integrations: [tailwind({ config: { applyBaseStyles: false } })],
  site: 'https://vocacion-area-i.example'
});
