# Emotional editing engineering rules

Last updated: 2026-11-27

## 1. Product development order

Emotional editing is developed frontend first.

1. Define the user flow, visual system, page states, and interaction behavior.
2. Define typed frontend/backend contracts for every capability.
3. Implement the frontend against deterministic mock clients and fixture data.
4. Review and freeze each contract before backend integration.
5. Integrate backend capabilities one at a time through adapters.
6. Replace mock clients incrementally and keep mock mode available for UI development and tests.

The frontend must cover empty, loading, success, partial-success, recoverable-error, fatal-error, cancellation, retry, and progress states before a real engine is connected.

## 2. Target repository shape

```text
Emotional-Editing/
├─ apps/
│  ├─ desktop/                 # Electron shell and desktop integration
│  └─ web/                     # React frontend
├─ packages/
│  ├─ contracts/               # Shared request, response and event schemas
│  ├─ ui/                      # Reusable design-system components
│  ├─ editor-client/           # Mock and local client implementations
│  ├─ workflow/                # Task orchestration and state transitions
│  └─ adapters/                # Stable interfaces over external engines
├─ services/                   # Engines that must run as separate processes
├─ vendor/                     # Upstream source only when modification is required
├─ fixtures/                   # Small redistributable development fixtures
├─ third_party/
│  ├─ REGISTRY.md              # Dependency inventory and ownership
│  ├─ NOTICE.md                # Required attribution and notices
│  └─ licenses/                # Exact upstream license texts
└─ docs/
   ├─ architecture/
   └─ decisions/               # Architecture decision records
```

Directories are created only when the first real component needs them.

## 3. Architecture boundaries

- Frontend code may depend on `contracts`, `ui`, and `editor-client`.
- Frontend code must not import an engine SDK, native binding, vendor source, or service implementation.
- Contracts contain transport-neutral domain types and runtime validation schemas.
- Workflow code coordinates jobs but does not contain engine-specific command construction.
- Each external capability implements a product-owned adapter interface.
- Engine-specific paths, flags, environment variables, output parsing, retries, and error translation stay inside its adapter.
- Internal errors exposed to the UI must use stable product error codes and localized, actionable messages.
- Long-running work must expose progress, cancellation, timeout, logs, and cleanup behavior.
- User media remains local unless a feature explicitly states and obtains consent for network transfer.

Example boundary:

```ts
interface TranscriptionProvider {
  transcribe(input: TranscribeInput, context: JobContext): Promise<Transcript>;
}

interface SilenceDetectionProvider {
  analyze(input: AnalyzeAudioInput, context: JobContext): Promise<SilenceRange[]>;
}
```

Provider names and upstream data structures must not leak into shared product contracts.

## 4. External project integration policy

Choose the least coupled integration method that meets the requirement:

1. **Executable subprocess** for tools such as FFmpeg or whisper.cpp. Pass arguments as arrays; never use shell interpolation.
2. **Package-manager dependency** for stable libraries with compatible licenses.
3. **Git subtree** when full upstream source must be tracked with few local changes.
4. **Maintained fork** when long-term source changes are necessary.
5. **Separate service** for incompatible runtimes, heavy Python/model stacks, isolation, or independent resource management.

Git submodules require an explicit architecture decision because they increase checkout and CI complexity. Copying upstream source directly into product directories is prohibited.

Every engine must be replaceable without changing frontend components or shared domain models.

## 5. Third-party registry gate

Before an external project, binary, model, font, or dataset is added, record it in `third_party/REGISTRY.md` with:

- project and capability name;
- official upstream repository and release page;
- exact tag, version, commit SHA, and checksum where applicable;
- integration method and adapter owner;
- code license and redistribution obligations;
- binary-build license and codec implications;
- model-weight and dataset licenses as separate entries;
- whether local modifications exist and where their patches live;
- supported operating systems and architectures;
- data access and network behavior;
- update procedure, review date, and rollback version;
- security advisories and known operational risks.

No dependency may be described only as “open source.” Its exact license and distribution obligations must be known. Required copyright, license, and attribution files remain in source and packaged products even when product-facing open-source promotion is removed.

Dependencies with GPL, AGPL, SSPL, BSL, noncommercial, research-only, or unclear terms require a written architecture/licensing decision before integration or redistribution.

## 6. Upstream and patch management

- Pin reproducible versions; do not build releases from floating branches.
- Keep product patches small and isolated from upstream source.
- Store patch intent and upstream issue links in an architecture decision or patch README.
- Perform upstream upgrades in dedicated pull requests.
- Each upgrade records old/new versions, changelog impact, license changes, patch reapplication, security impact, test results, and rollback instructions.
- Never silently edit vendored code without recording the delta.

## 7. Frontend and contract rules

- The UI language is Simplified Chinese; product name is `Emotional editing`.
- English typography prefers Helvetica; Chinese typography prefers bundled Source Han Sans with its license included.
- Product-facing text must not expose upstream repository names, CLI implementation details, stack traces, or raw engine errors.
- Accessibility names, keyboard behavior, loading states, and error recovery are part of feature completion.
- Mock responses must conform to the same runtime schemas as real responses.
- Contract changes require compatibility notes and coordinated mock/client updates.
- UI fixtures must be small, redistributable, and free of personal or confidential data.

## 8. Backend and process rules

- No shell command construction from user input. Spawn executables with explicit argument arrays.
- Validate all input at process, file, IPC, and service boundaries.
- Confine project files and generated outputs to an explicit workspace.
- Treat filenames as Unicode and support spaces and punctuation on Windows.
- Capture exit code, signal, stdout, stderr, duration, engine version, and job ID without leaking sensitive paths in user-facing messages.
- Set resource limits, timeouts, cancellation, and cleanup for every external process.
- Probe metadata without decoding complete media files.
- Backend modules return product domain results rather than raw engine output.

## 9. Git workflow

- Protect `main`; routine work uses `<type>/<short-kebab-description>` branches.
- Use Conventional Commits: `feat`, `fix`, `docs`, `test`, `refactor`, `build`, `ci`, `chore`, or `revert`.
- One pull request should contain one coherent change.
- External-engine additions and upgrades use their own pull requests.
- Stage named files and review the complete diff before committing.
- Do not force-push shared branches or discard uncommitted work without explicit authorization.
- Generated builds, downloaded binaries, user media, model weights, secrets, and caches stay out of Git unless an approved distribution design explicitly requires them.

## 10. Quality gates

Frontend completion requires:

- visual review at supported window sizes;
- keyboard and accessibility review;
- mock coverage for all defined states;
- contract validation;
- type-check, lint, build, and focused interaction tests.

Engine integration completion requires:

- registry and license review;
- adapter unit tests with deterministic fixtures;
- supported-platform smoke tests;
- cancellation, timeout, malformed-input, missing-binary, and Unicode-path tests;
- packaged-application verification, not only source-mode verification;
- documented version, checksum, diagnostics, and rollback.

## 11. Decision records

Create an architecture decision record before:

- adopting or replacing a major external engine;
- adding a copyleft or source-available dependency;
- introducing a separate service or network transfer;
- changing the workspace or privacy model;
- choosing subtree, submodule, vendoring, or a maintained fork;
- changing public contracts or release packaging.

Each record states the context, options considered, decision, consequences, migration plan, and rollback plan.
