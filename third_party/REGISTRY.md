# Dependency registry

The desktop UI team owns these unmodified npm dependencies. All versions and npm integrity hashes are pinned in package-lock.json. The target verified here is Windows x64. The renderer reads local assets and user-selected files. Installing dependencies requires network or populated caches. No external editing engine, model, or font is bundled.

| Dependency | Version | Integration | License | Upstream and releases |
|---|---|---|---|---|
| Electron | 39.8.10 | Desktop window and embedded Chromium | MIT plus bundled Chromium and codec notices | https://github.com/electron/electron/releases/tag/v39.8.10 |
| React and React DOM | 19.3.1 | Renderer | MIT | https://github.com/facebook/react/releases |
| Vite | 7.3.8 | Build tool | MIT | https://github.com/vitejs/vite/releases |
| TypeScript | 5.9.3 | Type checker | Apache-2.0 | https://github.com/microsoft/TypeScript/releases |
| @types/react and @types/react-dom | 19.3.3 and 19.3.0 | Build-time typings | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |

Review date 2026-11-27. First integration. Roll back with the corresponding lockfile and source revision. Review upstream release notes, security advisories and license changes before upgrading or distributing. Retain Electron's LICENSE and LICENSES.chromium.html with its binary distribution. No codec redistribution review or external release is part of the internal demo.

Reicon React 1.2.6 | https://github.com/dqev/reicon | npm package, UI owner | MIT; retain license and Solar Icons by 480 Design CC BY 4.0 attribution | unmodified, cross-platform SVG, offline | reviewed 2026-11-27; upgrades via lockfile review; initial integration.
