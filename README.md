# Emotional editing desktop

## Run

Use Node.js 24 and npm on Windows x64. From the repository root, run:

```powershell
npm ci
npm start
```

The start command type-checks the project, builds the React renderer, and opens it in Electron. After a successful build, `npm run desktop` opens the existing build directly. Use `npm run package:win` to create the portable directory, then launch `release/win-x64/Emotional editing.exe`. Keep the complete directory together when moving it to another machine.

## Editor

The demo opens the `Outfit Check pt.07` project. The left panel controls text, audio, effects, and color grades. The center contains a portrait preview and four-track timeline. The right panel contains AI Director suggestions and the prompt composer.

Clips can be moved within their tracks. Click or drag the ruler to seek. When the timeline ruler has focus, use the arrow keys for 0.1-second steps, Shift with an arrow key for one-second steps, and Home or End for the timeline boundaries. Escape closes the expanded preview. Imported media remains local to the current app session.

AI suggestions and prompt responses use deterministic demo behavior. Export produces an edit-decision JSON file. Video encoding and online model integrations are outside the current demo.

## Key files

- [Design index and Figma sources](docs/design/README.md)
- [React editor](apps/web/src/outfit.tsx) and [timeline component](apps/web/src/OutfitTimeline.tsx)
- [Electron entry point](apps/desktop/main.cjs)
- [Engineering rules](ENGINEERING_RULES.md) and [dependency registry](third_party/REGISTRY.md)
- [Frontend and backend development workflow](docs/development-workflow.md)

## Live desktop review

Use `npm run dev` during UI work. Vite updates the renderer as source files change. Use `npm run desktop:dev` in a second terminal to open Electron against the development server. The production path remains `npm run package:win`, followed by launching the generated executable for final verification.
