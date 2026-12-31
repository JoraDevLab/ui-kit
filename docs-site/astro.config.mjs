import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import angular from '@analogjs/astro-angular';
import { KIT_ROOT } from '../scripts/paths.mjs';
import { componentDocs, componentSidebar } from './scripts/component-docs.mjs';
import { STORYBOOK_PATH, storybook, storybookDocsIds } from './scripts/storybook.mjs';

/** Drives canonical URLs, the sitemap and robots.txt. DOCS_SITE_URL overrides it, e.g. for a preview deploy. */
const SITE = process.env.DOCS_SITE_URL || 'https://ui-kit.jora.dev';

/** Every Angular entry point the kit or its examples can import. See vite.resolve below. */
const ANGULAR_PACKAGES = [
  '@angular/core',
  '@angular/common',
  '@angular/forms',
  '@angular/cdk',
  '@angular/animations',
  '@angular/platform-browser',
  '@angular/platform-server',
  '@angular/compiler',
];

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    // Writes src/content/docs/components/*.mdx from the kit sources; must run before Starlight
    // reads the content collection.
    componentDocs(),
    // The kit's Storybook under /storybook/ (scripts/storybook.mjs).
    storybook(),
    angular(),
    starlight({
      // The product name. The header shows the short "jui" mark (src/components/SiteTitle.astro).
      title: 'JoraDev UI',
      description:
        'JoraDev UI: design tokens and .jui-* CSS classes for any stack, plus standalone signal-based Angular components built on the same classes.',
      favicon: '/favicon.svg',
      // The 404 lives in src/pages/404.astro; see the comment there.
      disable404Route: true,
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/JoraDevLab/ui-kit',
        },
      ],
      customCss: ['./src/styles/site.scss'],
      components: {
        // Injects the data-mode/palette/variant/contrast switcher next to
        // Starlight's own light/dark toggle.
        ThemeSelect: './src/components/ThemeSelect.astro',
        // The "jui" logo instead of the full site title.
        SiteTitle: './src/components/SiteTitle.astro',
        // No Starlight hero on the home page, which renders its own (src/pages/index.astro).
        Hero: './src/components/Hero.astro',
      },
      head: [
        {
          tag: 'script',
          attrs: { src: '/theme-init.js' },
        },
      ],
      sidebar: [
        // Not an Astro page: the Storybook build copied in by scripts/storybook.mjs.
        { label: 'Storybook', link: STORYBOOK_PATH, attrs: { target: '_blank', rel: 'noopener' } },
        {
          label: 'npm packages',
          items: ['@joradev/ui-kit-core', '@joradev/ui-kit-angular'].map((name) => ({
            label: name,
            link: `https://www.npmjs.com/package/${name}`,
            attrs: { target: '_blank', rel: 'noopener' },
          })),
        },
        {
          label: 'Guides',
          items: [
            { label: 'Getting Started', slug: 'guides/getting-started' },
            { label: 'Theming', slug: 'guides/theming' },
            { label: 'JuiThemeService', slug: 'guides/theme-service' },
            { label: 'JuiTextScaleService', slug: 'guides/text-scale' },
            { label: 'Icons', slug: 'guides/icons' },
            { label: 'Localization', slug: 'guides/localization' },
            { label: 'Prose', slug: 'guides/prose' },
          ],
        },
        // One group per `type`, ordered by `order`, from each doc/index.en-US.md.
        ...componentSidebar(),
      ],
    }),
    sitemap(),
  ],
  vite: {
    // Kit root for <Demo src>. Computed here: Demo.astro is bundled, so import.meta.url
    // of scripts/paths.mjs would no longer point into the kit.
    define: {
      __JUI_KIT_ROOT__: JSON.stringify(KIT_ROOT),
      // Component folder name → Storybook docs id, for links into /storybook/ (home page).
      __JUI_STORYBOOK_IDS__: JSON.stringify(storybookDocsIds()),
    },
    resolve: {
      // One Angular copy for the demos outside the site root (two fail with NG0203); `dedupe`, not
      // an alias, so astro-angular's `ssr.noExternal` still matches.
      dedupe: [...ANGULAR_PACKAGES, 'rxjs', 'tslib', 'zone.js'],
    },
    css: {
      preprocessorOptions: {
        scss: { quietDeps: true, silenceDeprecations: ['import', 'legacy-js-api'] },
      },
    },
  },
});
