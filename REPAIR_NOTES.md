# Pratiksha Bhusal Portfolio — Safe Portrait Reveal Update

This update is based on the latest ZIP supplied by Pratiksha.

## Scope

Only the homepage portrait implementation and its related CSS were changed. The navigation, typography, backgrounds, page sections, project content, and other portfolio components were left untouched.

## What changed

- The original portrait is now a normal, always-visible image layer. It is never hidden by JavaScript or a canvas.
- The chrome/python portrait is a second image layer positioned over the original.
- Moving the pointer over the portrait moves a soft circular CSS mask on the second image only.
- Moving the pointer away fades out the second layer and leaves the original photograph visible.
- The reveal uses the image's actual rendered bounds, so its cursor position follows the pointer.
- Both image layers use the same 933 × 1400 canvas, `object-fit: contain`, and centered positioning.
- No brightness, contrast, saturation, blend-mode, or colour filter is applied to the original portrait.
- The WebGL/canvas portrait renderer is no longer used by the homepage. This avoids hiding the real image if WebGL fails.

## Files changed

- `src/components/Hero.jsx`
- `src/styles/index.css`

The older `src/utils/portraitReveal.js` file is retained in the project but is no longer imported by the homepage.

## Run locally

Open a terminal in this `portfolio` folder (the folder containing `package.json`), then run:

```bash
npm install
npm run dev
```

Move the pointer over the portrait to reveal the chrome/python layer. Move the pointer away to return to the original portrait.

## Visual note

The generated chrome/python portrait is a stylized, differently posed interpretation of the original photo. The two source subjects are not identical cutouts, so the snake and metallic styling will be revealed within the cursor circle but the two figures will not perfectly align anatomically.
