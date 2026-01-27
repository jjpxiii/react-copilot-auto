# Frequently Asked Questions

## Getting Started

### Q: How do I start the development server?

**A:**

```bash
npm install  # First time only
npm run dev
```

The app will open at `http://localhost:5173`

### Q: Is there any setup needed?

**A:** No! Everything is configured. Just install dependencies and run `npm run dev`.

### Q: What if I get an error running npm run dev?

**A:** Make sure you have:

- Node.js 16+ installed
- All dependencies installed: `npm install`
- Port 5173 is not in use

## Features & Usage

### Q: How do I search for a character?

**A:** On the home page:

1. Type a character name in the search input
2. You'll see suggestions in the dropdown (typeahead)
3. Hit Enter or click Search
4. See results in the grid

### Q: Can I go back from character details?

**A:** Yes, use your browser's back button or search again.

### Q: Where do the character images come from?

**A:** They're served directly from the Simpsons API CDN (thesimpsonsapi.com).

### Q: Does the search work offline?

**A:** Only if you've already loaded the app and characters are cached. First visit requires internet.

## Building & Deployment

### Q: How do I build for production?

**A:**

```bash
npm run build
```

This creates an optimized `dist/` folder.

### Q: How do I deploy to Cloudflare?

**A:**

```bash
npm run deploy
```

Or manually:

```bash
npm run build
npx wrangler pages deploy dist
```

First time? Run `npx wrangler login` to authenticate.

### Q: What's the build size?

**A:**

- CSS: 0.91 KB (0.49 KB gzipped)
- JS: 232 KB (74.5 KB gzipped)
- Very optimized!

### Q: Can I deploy to other platforms?

**A:** Yes! The `dist/` folder is static HTML/CSS/JS, so you can:

- Deploy to Vercel
- Deploy to Netlify
- Deploy to GitHub Pages
- Use any static hosting

## Storybook & Development

### Q: What is Storybook?

**A:** It's interactive documentation for your components. View it with:

```bash
npm run storybook
```

### Q: How do I add new components to Storybook?

**A:**

1. Create `MyComponent.tsx`
2. Create `MyComponent.stories.tsx` with the same pattern as existing stories
3. Run `npm run storybook` to see it

### Q: Can I run Storybook tests?

**A:**

```bash
npm test
```

This runs all Storybook stories as tests.

## Testing

### Q: How do I run tests?

**A:**

```bash
npx vitest run src/__tests__/api.test.ts
```

### Q: Are the tests hitting the real API?

**A:** No! They use MSW (Mock Service Worker) to mock the API. No network calls made.

### Q: How do I add more tests?

**A:** Create files in `src/__tests__/` following the same pattern as `api.test.ts`.

### Q: Can I test components?

**A:** The Storybook stories ARE component tests. Run `npm test` to test them.

## Code & TypeScript

### Q: Is this TypeScript?

**A:** Yes! 100% TypeScript throughout. It compiles without errors.

### Q: How do I add new types?

**A:** Add to `src/types/index.ts` and import with:

```typescript
import type { YourType } from "../types";
```

### Q: What if I get TypeScript errors?

**A:** Run `npm run build` to see detailed errors, then check the files mentioned.

### Q: Can I use JavaScript instead of TypeScript?

**A:** The project is TypeScript-first, but you can write `.js` files if needed.

## Design & Styling

### Q: How is styling done?

**A:** Tailwind CSS v4.1. Classes like `md:grid-cols-2` for responsive design.

### Q: How do I customize colors?

**A:** Edit `tailwind.config.js` (if needed) or modify Tailwind classes directly.

### Q: Is it responsive?

**A:** Yes! Works on:

- Mobile (default)
- Tablet (md: prefix, 768px+)
- Desktop (lg: prefix, 1024px+)

### Q: Can I change the design?

**A:** Absolutely! All styling is in Tailwind classes in the JSX.

## Performance

### Q: Is it fast?

**A:** Yes!

- Vite provides instant HMR (hot reload)
- Production build is highly optimized
- API data is cached in Context

### Q: How long does it take to build?

**A:** About 5 seconds for production build.

### Q: Does it work on slow networks?

**A:** Yes, but first load requires fetching all characters. Subsequent loads are instant due to caching.

## API Integration

### Q: What API is used?

**A:** The Simpsons API at `https://thesimpsonsapi.com/api`

### Q: How many characters are available?

**A:** 1,180+ characters (fetched and cached on app load).

### Q: Can I use a different API?

**A:** Yes, modify `src/api/index.ts` and update types in `src/types/index.ts`.

### Q: What if the API is down?

**A:** The app won't work until it's back up. You could add error handling to show a message.

## Routing & Navigation

### Q: How is routing set up?

**A:** React Router v7 with these pages:

- `/` - Home
- `/search?q=query` - Search results
- `/character/:id` - Character details

### Q: Can I add new pages?

**A:** Yes, add them to `src/App.tsx` in the Routes section.

### Q: How do I pass data between pages?

**A:**

- Via Context (for global data like all characters)
- Via URL params (for search queries, IDs)
- Via React Router location state

## State Management

### Q: How is state managed?

**A:** React Context API for global state (characters list).

### Q: Why not Redux?

**A:** Context API is simpler for this app's size. Consider Redux for much larger apps.

### Q: Can I add more context?

**A:** Yes, create new files in `src/context/` following the CharactersContext pattern.

## Troubleshooting

### Q: Port 5173 is already in use

**A:** Either:

- Close the app using port 5173
- Or run: `npm run dev -- --port 3000`

### Q: npm install fails

**A:** Try:

```bash
npm cache clean --force
npm install
```

### Q: Build fails

**A:** Run `npm run lint` and fix errors, then try `npm run build` again.

### Q: Tests fail

**A:** Run `npx vitest run` to see detailed error messages.

### Q: Storybook won't start

**A:** Try:

```bash
rm -rf node_modules/.cache
npm run storybook
```

### Q: Characters not loading

**A:** Check browser console for errors. Make sure you have internet connection for first load.

## Advanced Questions

### Q: How do I add authentication?

**A:** Add an auth provider (e.g., Auth0) in `src/App.tsx` and wrap the Router.

### Q: Can I add a backend?

**A:** Yes, create API routes and call them from `src/api/index.ts`.

### Q: How do I add a database?

**A:** Connect to a backend database through API calls, or use a service like Firebase.

### Q: Can I add PWA support?

**A:** Yes, add `vite-plugin-pwa` to Vite config and manifest file.

### Q: How do I add dark mode?

**A:** Add a theme context and use Tailwind's `dark:` utilities.

## Help & Support

### Q: Where's the code?

**A:** Everything is in the `src/` folder. Start with `src/App.tsx`.

### Q: Where's the documentation?

**A:**

- `00_START_HERE.md` - This file
- `QUICK_START.md` - Quick reference
- `PROJECT_SETUP.md` - Detailed guide
- `ARCHITECTURE.md` - Visual guide
- `IMPLEMENTATION_SUMMARY.md` - Feature breakdown

### Q: How do I ask for help?

**A:** Look for comments in the code or check the docs above.

### Q: Can I modify the code?

**A:** Yes! It's your project. Modify anything you want.

### Q: How do I add new features?

**A:**

1. Create components in `src/components/`
2. Add their stories in `.stories.tsx` files
3. Add tests in `src/__tests__/`
4. Add types in `src/types/`
5. Update routing if needed in `src/App.tsx`

---

## Quick Reference Commands

```bash
npm run dev              # Development 🚀
npm run build            # Production build 📦
npm run lint             # Check code quality ✓
npm run storybook        # View components 📖
npm test                 # Run tests ✅
npm run deploy           # Deploy to Cloudflare ☁️
```

---

**Happy coding! 🎉**
