# Contributing to expo-modern-table

Thanks for helping out! Bug reports, docs fixes, translations and pull requests are all welcome.

## Before you start

- **Questions, ideas, general feedback:** comment on the pinned
  [feedback issue](https://github.com/melihmuratpesmen/expo-modern-table/issues/21).
- **Bugs:** open an issue with the bug report form. A short code snippet helps a lot.
- **Larger changes** (new props, behaviour changes, new dependencies): open an issue first so we
  can agree on the API before you spend time on it. Small fixes can go straight to a pull request.
- **Security issues:** don't open a public issue. See [SECURITY.md](./SECURITY.md).

## Setup

You need Node.js 22 (CI uses 22; the example app needs 22.13 or newer), npm and git.

```bash
git clone https://github.com/<your-username>/expo-modern-table.git
cd expo-modern-table
npm ci # also builds lib/ through the prepare script
```

## Project layout

| Path                 | What                                                                  |
| -------------------- | --------------------------------------------------------------------- |
| `src/`               | The library: components, `core/` (pure table logic), `hooks/`, `theme/`, `utils/` |
| `src/**/__tests__/`  | Jest tests                                                            |
| `lib/`               | Build output of `bob build`, don't edit it                            |
| `example/`           | Expo showcase app, also exported as the live web demo                 |
| `website/`           | Documentation site (Astro Starlight)                                  |
| `docs/`              | Known issues, deferred items, launch material                         |

## Running the example app

The example app imports the library straight from `src/`, so your changes show up when the app
reloads.

```bash
cd example
npm install
npm run start:go # Expo Go (SDK 58); press i / a for a simulator or scan the QR code
npm run web      # in the browser
```

## Checks

These are the same checks CI runs on every pull request:

```bash
npm run typecheck
npm run lint
npm run format:check # `npm run format` fixes formatting
npm test
```

CI also runs `npm pack --dry-run`. For pull requests from forks, the checks of a first-time
contributor start after a maintainer approves the run.

## Pull requests

- Branch off `main` and open the pull request against `main`. Keep one topic per pull request.
- Add or update tests for behaviour changes.
- Update the docs (`README.md` and/or `website/src/content/docs/`) when you change public props or
  behaviour.
- Add a line to `CHANGELOG.md` under `## Unreleased` (add that heading at the top if it isn't
  there).
- For UI changes, attach a screenshot or a short recording and say which platforms you tried
  (iOS / Android / web).
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/):
  `feat: …`, `fix(android): …`, `docs: …`, `chore: …`.

You don't need to bump the version: releases and npm publishing are done by the maintainer.

## License

By contributing you agree that your contributions are licensed under the project's
[MIT License](./LICENSE).

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](./CODE_OF_CONDUCT.md).
