# RS Interactive Resume

A Visual Studio-style interactive resume built with Vue 3, TypeScript and Vite.

## Scripts

| Command             | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the dev server                          |
| `npm run build`     | Type-check and build for production           |
| `npm run lint`      | ESLint, including `vuejs-accessibility` rules |
| `npm run typecheck` | `vue-tsc --noEmit`                            |
| `npm test`          | Unit tests (Vitest)                           |
| `npm run test:e2e`  | Playwright end-to-end and accessibility tests |

## Mobile

The layout adapts below 768px with 44px touch targets and safe-area insets. The app ships a web app manifest, an `apple-touch-icon` and a `theme-color` that follows the selected theme, so it can be added to a home screen. Hover styles apply only on hover-capable devices.

## Accessibility

The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level AA.

Automated coverage (`e2e/accessibility.spec.ts`):

- axe-core scans with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and best-practice tags across the menus, dialogs, Preferences, both themes, the terminal and the Business Card.
- Keyboard navigation, focus restoration after dialogs and menus close, and a visible focus indicator.
- Reflow at 320 CSS pixels, 200% zoom, and portrait and landscape orientations, plus text-spacing overrides.
- Forced-colors (high contrast) mode.
- Static checks through `eslint-plugin-vuejs-accessibility`.

Automated tools detect only part of WCAG. Before a release, test manually with a screen reader (NVDA or JAWS on Windows, VoiceOver on macOS and iOS), covering the terminal log announcements, the menu bar, dialog focus handling and the Business Card.

### Reporting barriers

If you find something that is hard or impossible to use with assistive technology, open an issue in this repository describing the page, your browser and assistive technology, and what happened.
