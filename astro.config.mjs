import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://freedom45.co.uk',
  // Root by default (real site). Sandbox previews build under a subpath via
  // PREVIEW_BASE=/<demo>/ so several demos can share one static host.
  base: process.env.PREVIEW_BASE || '/',
  trailingSlash: 'never',
  // Whitespace in the HTML as Astro 5 and 6 wrote it (7's default drops spaces between inline elements).
  compressHTML: true,
  // Without a target the CSS minifier drops the -webkit- prefixes Safari needs for the glass blur.
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] } },
});
