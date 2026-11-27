# Product development workflow

## Live desktop UI loop

Run the renderer and Electron shell in separate terminals:

```powershell
npm run dev
npm run desktop:dev
```

Vite applies renderer changes to the desktop window immediately. Use this loop for layout, component states, timeline behavior, and copy. Before committing, run `npm run package:win` and review the generated executable at 1480×940 and the minimum supported 1020×700 window size.

## Frontend evolution

1. Start with a user task and define its empty, loading, success, partial, recoverable-error, fatal-error, progress, cancellation, and retry states.
2. Convert repeated controls into components and design tokens before adding more editor screens.
3. Keep timeline time, selection, media, and background jobs in explicit domain state rather than individual panel state.
4. Define typed contracts and deterministic mocks before connecting an engine.
5. Verify keyboard navigation, accessible names, resizing, overflow, and packaged Electron behavior for every completed workflow.

## Backend integration

1. Add transport-neutral schemas in `packages/contracts` for imports, analysis jobs, edit decisions, progress events, cancellation, and exports.
2. Add a typed Electron preload bridge. Renderer code calls product contracts through the bridge and never imports Node.js, FFmpeg, or model SDKs.
3. Put long-running orchestration in a worker process. Every job reports progress, supports cancellation and timeout, and cleans up temporary files.
4. Wrap each engine behind an adapter in `packages/adapters`. Keep executable paths, flags, output parsing, and engine-specific errors inside the adapter.
5. Start with metadata probing and deterministic edit-decision export, then add preview rendering, final rendering, transcription, and AI analysis one capability at a time.

The earlier MakeMyClip code preserved in `D:/Projects/Emotional-Editing-cleared-backup-20261127` can serve as implementation evidence for FFmpeg operations. Reintroduce individual capabilities through product-owned contracts and adapters after license and behavior review.

## Suggested agent roles

- A design-system agent maintains tokens, components, Reicon usage, Figma parity, and responsive desktop behavior.
- An interaction-QA agent operates the packaged application, checks keyboard and pointer paths, and records visual regressions at supported window sizes.
- A contract agent owns runtime schemas, mock behavior, and compatibility notes between the renderer and desktop bridge.
- An engine-adapter agent integrates one media capability at a time and owns process safety, progress, cancellation, and fixture-based tests.

Keep these roles scoped to separate branches or worktrees. Review contract changes before engine implementation and run packaged-app checks before merging a user-facing workflow.
