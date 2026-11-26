# Electron desktop design

## Goal

Ship the existing local-first editor as a Windows desktop application without duplicating the editing engine or changing the CLI, MCP server, browser UI, or npm library entry points.

## Architecture

The desktop application is a thin Electron main process in `desktop/main.ts`. It imports the public `startUiServer` API from the built editor library, assigns a persistent workspace under the user's Documents directory, starts the Hono server without opening the system browser, and loads that loopback URL in a hardened `BrowserWindow`.

Development keeps the same backend but loads the Vite development URL so React and CSS changes use HMR. Production loads the URL returned by the Hono server, which serves the compiled UI from `dist/web`. The server is stopped during application shutdown.

The normal package metadata continues to point at `dist/index.js`. electron-builder overrides `main` only inside packaged desktop artifacts, setting it to `dist/desktop/main.js`. This preserves existing npm consumers and avoids a second package with duplicated runtime dependencies.

## Security and data

The renderer runs with context isolation, Node integration disabled, and sandboxing enabled. External navigation opens in the system browser. The existing loopback host checks, CSRF checks, and workspace confinement remain authoritative. Desktop projects default to `Documents/MakeMyClip`; users can still override this with `MAKEMYCLIP_WORKSPACE`.

## Packaging and FFmpeg

`ffmpeg-static` remains a subprocess dependency. Its executable is unpacked from ASAR so Windows can launch it. The package creates unpacked and NSIS targets. Commercial distributors must separately review the FFmpeg build and license obligations.

## Verification

CI continues to run lint, both TypeScript checks, Vitest, and the web/core build. Desktop verification additionally compiles the Electron entry and creates an unpacked application. Manual smoke testing covers first launch, Chinese paths, import, timeline edit, undo, export, restart, occupied default port, and operation without Node installed globally.
