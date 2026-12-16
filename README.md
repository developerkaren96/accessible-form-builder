# Accessible Form Builder

Create text and email fields, toggle required validation, preview errors and export a JSON schema.

## Run locally

Requires Node.js 18 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Checks

```sh
npm test
npm run build
```

## Implementation

- `app.ts` manages the browser interface and interactions.
- `core.ts` contains typed, independently tested logic.
- `style.css` provides responsive styles and visible keyboard focus.
- `tests.mjs` runs core tests with the Node.js test runner.

## Scope

The preview validates in the browser. Server-side validation is needed when integrating with a backend.

This is an independent portfolio prototype.
