# Installation Guide

## Vite + React + Tailwind CSS 4
```bash
npm install @vision71/ui react react-dom
```
In `src/index.css`:
```css
@import "tailwindcss";
@import "@vision71/ui/styles.css";
```
In `src/main.tsx`:
```tsx
import { Toaster, TooltipProvider } from "@vision71/ui";
```

## Next.js (App Router)
Install `@vision71/ui` and import `@vision71/ui/styles.css` in `app/globals.css`. Mark interactive client components with `"use client"` where needed.
