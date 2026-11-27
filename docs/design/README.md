# Design sources and delivery index

Before changing the Emotional editing interface, review this index, the [brand specification](品牌视觉设计规范-v1.0.md), the relevant Figma frame, and the current renderer. The approved direction uses a light workspace, dark title bar, and blue-violet brand accent. Dark moodboards remain references for the identity, fluid form, and emotional color range.

| Design area | Repository artifact | Editable source |
|---|---|---|
| Moodboard, fluid form, and color | [Approved direction](moodboard-v3.png) | [Brand specification](品牌视觉设计规范-v1.0.md) |
| Primary, horizontal, symbol, and monochrome marks | [Logo system](logo-system-v2.png) | [Renderer vector mark](../../apps/web/public/outfit/logo.svg) |
| Desktop icon and emotional extensions | [App icon system](app-icon-system-v2.png) | Concept board |
| Foundations and controls | [Local frame](boards/foundations.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=3-2) |
| Timeline and AI components | [Local frame](boards/editing-ai.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=4-2) |
| Decisions and modes | [Local frame](boards/decisions.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=5-2) |
| Director workspace and suggestion states | [Initial](boards/director.png), [preview](boards/director-preview.png), [applied](boards/director-applied.png) | [Initial](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=13-2), [preview](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=14-2), [applied](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=14-182) |
| Light desktop editor | [Local frame](boards/reference-edition.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=31-11) |

The [reference images](references/) preserve the supplied form, palette, and desktop-layout direction. Files prefixed with `emotional-editing` document earlier explorations. The `boards` directory contains the Figma page-layer index and frame snapshots. Use the links above for the editable Figma source.

## Desktop implementation

The renderer removes the Template and platform-brand areas, provides four property panels, reflects caption styling directly in the preview, supports horizontal clip movement, and provides timeline zoom. Dragging a clip preserves the current playhead position. The four main regions follow the proportions of the approved reference. All product UI, accessibility labels, and operational documentation use English.

Media import and soundtrack replacement use native file pickers. Edit and AI state remains scoped to the current app session. The supplied photography and thumbnails are local design fixtures; confirm their distribution rights before a public release.

[Packaged Windows desktop screenshot](desktop-windows.png)
