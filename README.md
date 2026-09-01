# NutriBase

A body fat percentage calculator based on the U.S. Navy method. Enter your body measurements and get an instant estimate, plus a classification chart that shows where you stand.

**Live demo:** https://rodrigomzanetti.github.io/NutriBase/

![NutriBase screenshot](src/assets/screen.png)

## Features

- Body fat estimation using the U.S. Navy formula, with separate equations for male and female
- Visual measurement guide: each field has an info button that reveals a diagram showing exactly where to measure
- Classification chart that adapts to the selected gender and highlights the user's range
- Input validation with clear error messages
- Mobile-first responsive layout

## Tech stack

- **React 19** with **TypeScript**
- **Vite** as build tool
- **React Router** for routing
- **CSS Modules** with a shared design token layer
- **Vitest** for unit testing
- Deployed to **GitHub Pages**

## Running locally

```bash
git clone https://github.com/RodrigoMZanetti/NutriBase.git
cd NutriBase
npm install
npm run dev
```

The app runs at `http://localhost:3000/NutriBase/`.

Other scripts:

```bash
npm test        # run the test suite
npm run build   # production build
npm run deploy  # build and publish to GitHub Pages
```

## Project structure

- `src/assets/` — Measurement guide images
- `src/components/` — Header, Form, Field, Result, Classification
- `src/styles/` — Global design tokens
- `src/types/` — Domain types (Measurements, ClassificationRange)
- `src/utils/` — Pure logic: calculation, validation, image map

## Technical decisions

**Business logic separated from components.** The Navy formula and the input validation live in `src/utils` as pure functions. They take data in and return data out, with no React involved — which means they can be unit tested without rendering anything. Components are left to handle rendering and state.

**Types that make invalid states impossible.** `gender` is typed as `"Male" | "Female" | null` rather than `string`. The calculation function only accepts a defined gender, so the compiler forces a check before the call instead of relying on the developer to remember one.

**Repeated markup extracted into a component.** The form has fourteen measurement inputs that were originally written out one by one. Extracting a `Field` component cut the file roughly in half and left a single place to change when the info button was added.

**Classification rendered from data, not images.** An earlier version displayed two static PNG charts. The current version stores the ranges as typed data and renders them, which allows the user's own range to be highlighted. Ranges are contiguous and compared as `min <= value < max`, so no value falls between two ranges.

**Stale results are cleared.** Changing any input resets the result, so the number on screen always matches the form that produced it.

**Optimized assets.** The measurement images were resized and recompressed, taking the production bundle from 11.6 MB to 1.7 MB.
