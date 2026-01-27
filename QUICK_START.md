# Quick Start Guide

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Features to Test:

1. **Home Page** - See a random Simpsons character
2. **Search** - Type a character name and hit Enter
3. **Search Results** - View all matching characters in a responsive grid
4. **Character Details** - Click any character to see full details

## Storybook (Component Development)

```bash
npm run storybook
```

View all components at `http://localhost:6006`

## Testing

Run the API tests with mocked service:

```bash
npx vitest run src/__tests__/api.test.ts
```

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Deploy to Cloudflare Pages

First, authenticate:

```bash
npx wrangler login
```

Then deploy:

```bash
npm run deploy
```

Or manually:

```bash
npm run build
npx wrangler pages deploy dist
```

## Project Architecture

- **Home Component** (`/`): Random character display + search input
- **Search Results Component** (`/search?q=...`): Grid of filtered characters
- **Character Details Component** (`/character/:id`): Full character information
- **CharactersContext**: Global state for all characters data
- **API Service**: Handles all Simpsons API calls
- **MSW Mocks**: Test API calls without hitting the real endpoint

## File Structure

```
src/
├── api/              # API integration
├── components/       # React components with Storybook stories
├── context/          # Global state (CharactersContext)
├── mocks/            # MSW handlers for testing
├── types/            # TypeScript types
├── __tests__/        # Unit tests
└── App.tsx           # Main app with routing
```

All files use TypeScript and compile without errors ✓
