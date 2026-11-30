# Design Systems course preview

The Design Systems card now shows a shared style feeding a button, field, and selected option. Its former click/confirmation illustration described an interaction without showing the course's subject. The card title, duration, destinations, frame, two-column catalog layout, and other course previews remain unchanged.

The component presentation draws on the library/canvas relationship shown in these Mobbin captures:

- [Figma: library components alongside styles and canvas examples](https://mobbin.com/screens/f8cd65d7-eb0c-4dc6-ba6c-8ad6172f7ee0?utm_source=codex&utm_medium=ai-assistant&utm_source_platform=mcp).
- [MagicPath: named reusable components and their previews](https://mobbin.com/screens/dc783687-e4fc-408a-ac50-427d5bfeecea?utm_source=codex&utm_medium=ai-assistant&utm_source_platform=mcp).

These screens inform the specimen presentation, not the original animation, control wording, connector arrangement, or the app's theme. Subframe's single-dialog example was inspected but did not inform this direction.

`course/overview-system.tsx` is used by the library card and the Design Systems overview. It cycles through three existing theme colors and two corner treatments; the Color and Corners buttons update the specimens directly and pause automatic changes. A separate pause/play button controls the cycle. The specimen never changes the application theme.

Animation runs only while the figure is in view and the document is visible, pauses on mouse hover or keyboard focus, and stops for reduced motion. Direct controls remain available for reduced motion and are visible on touch. Desktop controls reveal on card hover or control focus without blocking the course link. The SVG has a description of its current shared color and corner treatment.

Browser checks covered manual color and corner updates, matching specimen colors, staying on the library after changing controls, touch control visibility, reduced motion, and the 390px layout without horizontal overflow. Both preview and overview markup are covered by a rendering test. Learning tests (55), TypeScript, production build, and the Astryx built-output doctor pass. This is not a full accessibility conformance assessment.
