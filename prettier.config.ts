import type { Config } from 'prettier';

export default {
  semi: true,
  singleQuote: true,
  proseWrap: 'preserve',
  plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],
  overrides: [
    {
      files: '*.astro',
      options: {
        parser: 'astro',
      },
    },
  ],
} satisfies Config;
