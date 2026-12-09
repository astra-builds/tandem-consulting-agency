import { defineConfig } from 'astro/config';

export default defineConfig({
  redirects: { '/preview': '/sign-in' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
