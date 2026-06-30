# Seed Tap Garden

Seed Tap Garden is a lightweight touch-friendly planting clicker game built with Vite, React, and TypeScript.

Tap the current seed to grow it through several stages. When it matures, the plant joins your garden and unlocks in the Plant Dex. The game uses `localStorage` for all progress, including the current plant, tap progress, garden collection, discovered plants, total taps, and total matured plants.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Keep the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Deploy the project.

Vercel will install dependencies, build the app, and serve the generated `dist` folder.
