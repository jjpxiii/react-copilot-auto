# React Simpsons App

A modern React application that lets users explore and search for characters from The Simpsons using the official Simpsons API.

## Features

- 🎬 **Home Page**: Displays a random Simpsons character with their image
- 🔍 **Search**: Typeahead search functionality to find characters by name
- 📄 **Results Page**: Displays all matching characters from search queries
- 👤 **Character Details**: Detailed information page for each character including their portrait, occupation, status, and memorable phrases
- 🖼️ **CDN Images**: All character images served via The Simpsons API CDN for optimal performance
- 🎨 **Responsive Design**: Works seamlessly on desktop and mobile devices using Tailwind CSS
- 📖 **Storybook**: Interactive component documentation and testing
- ✅ **Testing**: Unit tests with mocked API using MSW
- ☁️ **Cloudflare Deploy**: Ready to deploy to Cloudflare Pages using Wrangler

## Tech Stack

- **React 19.2**: Latest React version with hooks and modern patterns
- **TypeScript**: Full type safety and compile-time error checking
- **Vite 7**: Lightning-fast build tool and dev server
- **React Router v6**: Client-side routing for multiple pages
- **Tailwind CSS 4**: Utility-first CSS framework for styling
- **Storybook 10**: Component documentation and visual testing
- **Vitest**: Unit testing framework with MSW for API mocking
- **MSW (Mock Service Worker)**: API mocking for testing
- **Wrangler**: Cloudflare CLI for deployment

## Project Structure

```
src/
├── components/        # React components (Home, SearchResults, CharacterDetails)
├── context/          # React Context for state management (CharactersContext)
├── api/              # API functions for fetching character data
├── types/            # TypeScript type definitions
├── mocks/            # Mock handlers for testing
├── __tests__/        # Unit tests
├── App.tsx           # Main app component with routing
├── main.tsx          # Application entry point
├── index.css         # Global styles
└── App.css           # App-specific styles
```

## Getting Started

### Installation

```bash
npm install
```

### Development

Start the dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Storybook

View interactive component documentation:

```bash
npm run storybook
```

Build storybook for CI/CD:

```bash
npm run build-storybook
```

## Testing

Run unit tests:

```bash
npx vitest run src/__tests__/api.test.ts
```

All tests use MSW to mock the API, ensuring tests run without external dependencies.

## Deployment to Cloudflare Pages

### Prerequisites

- Cloudflare account
- Wrangler CLI installed globally: `npm install -g wrangler`

### Deploy

Authenticate with Cloudflare:

```bash
npx wrangler login
```

Deploy the app:

```bash
npm run deploy
```

Or manually:

```bash
npm run build
npx wrangler pages deploy dist
```

## API Integration

This app uses the free, open **Simpsons API** at `https://thesimpsonsapi.com/api`

### Endpoints Used

- `GET /api/characters` - Fetch all characters (paginated, 20 per page)
- `GET /api/characters/:id` - Fetch a single character by ID

### Image CDN

All character images are served via the **Simpsons API CDN** at `https://cdn.thesimpsonsapi.com/500/` for optimal performance and reliability.

## Pages

### Home Page `/`

- Displays a random Simpsons character with their portrait
- Search input with datalist for typeahead functionality
- Click search to navigate to results page

### Search Results `/search?q=...`

- Grid layout showing all characters matching the search query
- Click any character card to view details
- Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)

### Character Details `/character/:id`

- Large character portrait
- Full character information:
  - Name
  - Age
  - Gender
  - Occupation
  - Status (Alive/Deceased)
  - Famous phrases

## Design

- **Mobile-First**: Optimized for mobile with responsive breakpoints
- **Tailwind CSS**: Clean, consistent utility-first styling
- **Accessibility**: Semantic HTML and ARIA considerations

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run storybook` - Start Storybook dev server
- `npm run build-storybook` - Build Storybook for deployment
- `npm test` - Run Storybook tests (runs all stories as tests)
- `npm run deploy` - Deploy to Cloudflare Pages

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

This project uses data from The Simpsons Wiki under the Creative Commons Attribution-ShareAlike License (CC BY-SA).

## Contributing

Feel free to open issues and pull requests for improvements!
