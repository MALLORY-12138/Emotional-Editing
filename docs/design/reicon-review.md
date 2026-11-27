# Reicon replacement and desktop experience review

Reviewed on 2026-11-27 using the Windows x64 portable build.

The interface uses Reicon React 1.2.6 Outline icons. Toolbars and action controls use 20px icons, while timeline clips use 14px icons. Color inherits from each control state. Buttons retain visible text or accessible names, and SVG elements are marked as decorative. The product mark remains the approved brand asset.

The desktop shell was checked at 1480×940 and 1280×720. Neither size produces horizontal page overflow, and the AI composer remains visible. Navigation, text alignment, mute, playback, undo/redo, export, suggestion cards, and quick-action icons have distinct meanings.

Playback controls provide at least a 30px target. Keyboard Home/End seeking, play/pause, color-grade selection, suggestion application, and undo were verified in the packaged Electron window. Type checking and portable packaging passed.

Current demo constraints include session-only edit state, deterministic AI responses, and JSON-only export. Short windows use independent scrolling for the property panel and media library. Vite reports ignored `use client` directives from the Reicon package during bundling; packaged runtime checks show no corresponding page errors.
