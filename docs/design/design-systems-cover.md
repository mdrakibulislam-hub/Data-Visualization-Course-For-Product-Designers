# Design Systems course preview

The Design Systems card now shows a shared style feeding a button, field, and selected option. Its former click/confirmation illustration described an interaction without showing the course's subject. The card title, duration, destinations, frame, two-column catalog layout, and other course previews remain unchanged.

The component presentation draws on the library/canvas relationship shown in these Mobbin captures:

- [Figma: library components alongside styles and canvas examples](https://mobbin.com/screens/f8cd65d7-eb0c-4dc6-ba6c-8ad6172f7ee0?utm_source=codex&utm_medium=ai-assistant&utm_source_platform=mcp).
- [MagicPath: named reusable components and their previews](https://mobbin.com/screens/dc783687-e4fc-408a-ac50-427d5bfeecea?utm_source=codex&utm_medium=ai-assistant&utm_source_platform=mcp).

These screens inform the specimen presentation, not the original animation, control wording, connector arrangement, or the app's theme. Subframe's single-dialog example was inspected but did not inform this direction.

`course/overview-system.tsx` is used by the library card and the Design Systems overview. It automatically cycles through three existing theme colors and two corner treatments. The preview has no heading or controls. The Accent panel uses a larger centered swatch, centered labels, and no duplicate color dot; the supporting line beneath the selected option is thicker. These are local specimen changes, not application-theme changes.

Animation updates only while the figure is in view and the document is visible, pauses on mouse hover or keyboard focus, and stops for reduced motion. The SVG describes its current shared color and corner treatment.

Browser checks cover automatic changes, matching specimen colors, removal of the preview header and controls, and the revised composition. Both preview and overview markup are covered by a rendering test. Learning tests (55), TypeScript, production build, and the Astryx built-output doctor pass. This is not a full accessibility conformance assessment.
