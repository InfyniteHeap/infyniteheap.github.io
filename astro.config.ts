import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  defineConfig,
  envField,
  fontProviders,
  svgoOptimizer,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { rehypeTableWrapper } from "./src/utils/rehypeTableWrapper";
import {
  inlineTocDeprecation,
  rehypeInlineToc,
} from "./src/utils/rehypeInlineToc";
import config from "./astro-paper.config";

const postsDir = fileURLToPath(
  new URL("./src/content/posts/", import.meta.url)
);

/**
 * Collects every character that can appear in a generated OG image.
 *
 * The Google fonts provider can download a subset containing only these
 * glyphs. Without it, a CJK family would pull in the complete multi-megabyte
 * font just to render a handful of post titles.
 */
function getOgGlyphs(): string[] {
  const glyphs = new Set<string>();
  const add = (value: string | undefined) => {
    for (const char of value ?? "") glyphs.add(char);
  };

  add(config.site.title);
  add(config.site.description);
  add(config.site.author);
  add("by");
  add(new URL(config.site.url).hostname);

  for (const entry of readdirSync(postsDir, {
    recursive: true,
    encoding: "utf8",
  })) {
    if (!/\.(md|mdx)$/i.test(entry)) continue;

    const source = readFileSync(join(postsDir, entry), "utf8");
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";

    for (const key of ["title", "description", "author"]) {
      const raw = frontmatter
        .match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]
        ?.trim();
      if (raw) add(raw.replace(/^["']|["']$/g, ""));
    }
  }

  return [...glyphs];
}

export default defineConfig({
  site: config.site.url,
  integrations: [
    mdx(),
    sitemap({
      filter: page =>
        config.features?.showArchives !== false || !/\/archives\/?$/.test(page),
    }),
    inlineTocDeprecation(),
  ],
  i18n: {
    locales: ["zh"],
    defaultLocale: "zh",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Deprecated: the theme no longer uses remark-toc or remark-collapse. They
    // stay in package.json so a customised config importing them still builds,
    // and are removed in v8.
    processor: unified({
      remarkRehype: {
        footnoteLabel: "脚注",
        footnoteBackLabel: (referenceIndex: number, rereferenceIndex: number) =>
          `返回引用 ${referenceIndex + 1}${
            rereferenceIndex > 1 ? `-${rereferenceIndex}` : ""
          }`,
      },
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeInlineToc,
        rehypeCallouts,
        rehypeTableWrapper,
      ],
    }),
    shikiConfig: {
      themes: { light: "min-light", dark: "night-owl" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      provider: fontProviders.google(),
      fallbacks: ["monospace"],
      weights: [300, 400, 500, 600, 700],
      styles: ["normal", "italic"],
      formats: ["woff", "ttf"],
    },
    {
      // Used by the OG image routes. Only the glyphs needed for OG text are
      // downloaded, and the font is not loaded by the site itself.
      name: "Noto Sans SC",
      cssVariable: "--font-noto-sans-sc",
      provider: fontProviders.google(),
      fallbacks: ["sans-serif"],
      weights: [400, 700],
      styles: ["normal"],
      formats: ["woff"],
      options: {
        experimental: {
          glyphs: getOgGlyphs(),
        },
      },
    },
  ],
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
