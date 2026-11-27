# Windows preview build

The Electron shell loads the relative Vite build with sandboxing and context isolation enabled. A portable directory supports the same renderer on Windows x64 machines without Node.js. The packaging script reuses the pinned Electron runtime and preserves its original license files.

Installer generation, code signing, and automatic updates require separate release decisions. A previous build can be reproduced from its source revision and lockfile.
