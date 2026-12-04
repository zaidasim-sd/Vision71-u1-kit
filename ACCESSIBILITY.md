# Accessibility Report

## Standards & Methodology
- Built on Radix UI primitives for WAI-ARIA compliant focus management, Escape key dismissal, and keyboard navigation.
- Automated `axe-core` checks via `vitest-axe` in `tests/a11y/accessibility.test.tsx`.

## Known Limitations
- Automated `axe-core` tests verify DOM-level rules but do not replace manual screen-reader (NVDA/VoiceOver) or full WCAG 2.1 AA audits.
