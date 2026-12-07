// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Shiki transformer: ```ts title="src/site.ts" adds data-filename="src/site.ts" to the <pre>,
 * which prose.css renders as a label.
 * @type {import('shiki').ShikiTransformer}
 */
const filenameLabel = {
  name: 'filename-label',
  pre(node) {
    const meta = this.options.meta?.__raw ?? '';
    const match = meta.match(/(?:title|filename)="([^"]+)"/);
    if (match) node.properties['data-filename'] = match[1];
  },
};

// GitHub Pages project site: https://anishansu100.github.io/anishansu-personal-website/
// If this ever moves to a <user>.github.io repo or a custom domain, set base to '/'.
export default defineConfig({
  site: 'https://anishansu100.github.io',
  base: '/anishansu-personal-website',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      // Light colors inline; prose.css swaps in --shiki-dark in dark mode.
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
      transformers: [filenameLabel],
    },
  },
});
