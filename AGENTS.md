# AGENTS.md

This repository is being rebuilt as **Emotional editing**.

Before changing the repository, read [ENGINEERING_RULES.md](./ENGINEERING_RULES.md) completely. It is the authoritative product architecture, dependency-management, licensing, Git, and delivery policy for both human and AI contributors.

## Required workflow

1. Check `git status --short` and preserve unrelated work.
2. Build the frontend and shared contracts before integrating backend engines.
3. Keep every external engine behind a typed adapter; product code must not depend directly on an upstream project's API or data model.
4. Register every third-party project before adding its code, binary, model, or dataset.
5. Use focused branches and Conventional Commits.
6. Run the checks relevant to the changed layer and report their real results.
7. Update `ENGINEERING_RULES.md` when an architectural or dependency-management decision changes.

Do not commit credentials, private keys, downloaded user media, model files without redistribution rights, generated installers, or local build caches.

Before UI or visual changes, read [the design index](docs/design/README.md), the linked brand specification, and the relevant reference board. Verify the result inside the desktop shell.
