# Working in this repository

Follow [Coding style](#coding-style) when editing scripts. Run `npm run lint:all`
before committing. GitHub Actions uses the same command.

## Coding style

- Use braces for every control-flow body covered by ESLint's `curly` rule,
  even for a single early return or loop statement.
- Separate adjacent statements in the same list with a blank line when either
  statement spans multiple lines. This includes imports, declarations and
  calls. Keep attached comments with their statements and preserve import groups.

Prettier controls wrapping and indentation. For a targeted fix, run
`npm exec -- eslint --fix src/components/Carousel.tsx` with the relevant path,
then run `npm run lint:all`. The policy lives in `eslint.config.mjs`.
