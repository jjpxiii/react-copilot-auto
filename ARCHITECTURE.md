# React Simpsons App - Visual Architecture & User Flow

## Application Architecture

```
┌─────────────────────────────────────────────────────┐
│              React App (Vite)                       │
│  ┌───────────────────────────────────────────────┐  │
│  │        React Router (BrowserRouter)           │  │
│  │  ┌─────────────────────────────────────────┐  │  │
│  │  │      CharactersProvider Context         │  │  │
│  │  │  ┌─────────────────────────────────────┐│  │  │
│  │  │  │          App Component              ││  │  │
│  │  │  │  ┌─────────────────────────────────┐││  │  │
│  │  │  │  │  Routes                        │││  │  │
│  │  │  │  │  ├─ / → Home                   │││  │  │
│  │  │  │  │  ├─ /search → SearchResults    │││  │  │
│  │  │  │  │  └─ /character/:id → Details   │││  │  │
│  │  │  │  └─────────────────────────────────┘││  │  │
│  │  │  │  ┌─────────────────────────────────┐││  │  │
│  │  │  │  │  API Service                   │││  │  │
│  │  │  │  │  ├─ fetchAllCharacters()       │││  │  │
│  │  │  │  │  └─ fetchCharacterById()       │││  │  │
│  │  │  │  └─────────────────────────────────┘││  │  │
│  │  │  │  ┌─────────────────────────────────┐││  │  │
│  │  │  │  │  Simpsons API                  │││  │  │
│  │  │  │  │  thesimpsonsapi.com/api/       │││  │  │
│  │  │  │  └─────────────────────────────────┘││  │  │
│  │  │  └─────────────────────────────────────┘│  │  │
│  │  └─────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
        │
        ├─ Vite Dev Server (http://localhost:5173)
        ├─ Storybook (http://localhost:6006)
        └─ Tests (Vitest + MSW Mocking)
```

## User Flow

```
┌──────────────┐
│ Home Page    │  ← Random Character + Search Input
│     /        │
└──────────────┘
       │
       │ User types character name
       │ & presses Enter or clicks Search
       │
       ▼
┌──────────────────────┐
│ Search Results Page  │  ← Grid of matching characters
│ /search?q=homer      │     (1 col mobile, 2 tablet, 3 desktop)
└──────────────────────┘
       │
       │ User clicks on a character
       │
       ▼
┌──────────────────────┐
│ Character Details    │  ← Full character info
│ /character/1         │     • Portrait
│                      │     • Name, Age, Gender
│                      │     • Occupation, Status
│                      │     • Phrases
└──────────────────────┘
       │
       │ User can search again
       │ (browser back button)
       │
       ▼
┌──────────────────────┐
│ Back to Search/Home  │
└──────────────────────┘
```

## Component Hierarchy

```
App
├── Router
│   └── Routes
│       ├── Route: /
│       │   └── Home
│       │       ├── useCharacters (Context)
│       │       ├── useState: randomChar
│       │       ├── useState: query
│       │       ├── useNavigate
│       │       └── JSX
│       │           ├── Image (portrait)
│       │           ├── Input (search)
│       │           └── Datalist (typeahead)
│       │
│       ├── Route: /search
│       │   └── SearchResults
│       │       ├── useSearchParams
│       │       ├── useCharacters (Context)
│       │       ├── Filter logic
│       │       └── JSX
│       │           └── Grid of character cards
│       │               └── Link to /character/:id
│       │
│       └── Route: /character/:id
│           └── CharacterDetails
│               ├── useParams
│               ├── fetchCharacterById
│               └── JSX
│                   ├── Image (portrait)
│                   └── Character details
│
└── CharactersProvider
    ├── useEffect (fetch all characters on mount)
    ├── useState: characters
    └── CharactersContext.Provider
```

## State Management

```
┌──────────────────────────────────────┐
│   CharactersContext (Global)         │
│                                      │
│   characters: Character[]            │
│   ├─ id: number                      │
│   ├─ name: string                    │
│   ├─ age: number                     │
│   ├─ gender: string                  │
│   ├─ occupation: string              │
│   ├─ portrait_path: string           │
│   ├─ phrases: string[]               │
│   └─ status: string                  │
│                                      │
│   Usage:                             │
│   const characters = useCharacters() │
└──────────────────────────────────────┘

Component-level State:
├─ Home
│  ├─ randomChar: Character | null
│  └─ query: string
├─ SearchResults
│  └─ (derives from URL params)
└─ CharacterDetails
   └─ (fetched by ID)
```

## Data Flow

```
┌─────────────────────────────────────────┐
│ App Initialization                      │
│ CharactersProvider mounts               │
└──────────────┬──────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────┐
│ API Call: GET /api/characters?page=1-60  │
│ (fetchAllCharacters loops through pages) │
└──────────────┬───────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────┐
│ Store characters in context              │
│ All components can access via            │
│ useCharacters() hook                     │
└──────────────┬───────────────────────────┘
               │
        ┌──────┴─────────────────┐
        │                        │
        ▼                        ▼
┌──────────────────┐    ┌──────────────────┐
│ Home Component   │    │ Context Updates  │
│ • Pick random    │    │ all other        │
│ • Show typeahead │    │ components       │
└──────────────────┘    └──────────────────┘
        │
        │ User searches
        │
        ▼
┌──────────────────────────────────────┐
│ SearchResults Component               │
│ • Get query from URL                  │
│ • Filter characters from context      │
│ • Display in grid                     │
└──────────────────────────────────────┘
        │
        │ User clicks character
        │
        ▼
┌──────────────────────────────────────┐
│ CharacterDetails Component             │
│ • Get ID from URL                     │
│ • Fetch character by ID               │
│ • Display full details                │
└──────────────────────────────────────┘
```

## API Integration Points

```
src/api/index.ts
│
├─ fetchAllCharacters()
│  │
│  ├─ GET /api/characters?page=1
│  ├─ GET /api/characters?page=2
│  ├─ ...loops until no more characters
│  │
│  └─ Called on: CharactersProvider mount
│
└─ fetchCharacterById(id)
   │
   ├─ GET /api/characters/{id}
   │
   └─ Called on: CharacterDetails mount
```

## Testing Architecture

```
┌──────────────────────────────────┐
│ Vitest Test Runner               │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ MSW (Mock Service Worker)        │
│                                  │
│ handlers:                        │
│ ├─ GET /api/characters           │
│ │  └─ Returns: [mockCharacters]  │
│ │                                │
│ └─ GET /api/characters/:id       │
│    └─ Returns: mockCharacter     │
│                                  │
│ No real network calls!           │
└──────────────┬───────────────────┘
               │
               ▼
┌──────────────────────────────────┐
│ Test Cases                       │
│ ├─ fetchAllCharacters()          │
│ └─ fetchCharacterById()          │
└──────────────────────────────────┘
```

## Deployment Flow

```
┌──────────────┐
│ npm run dev  │  ← Development
└──────────────┘

┌──────────────┐
│ npm run test │  ← Testing
└──────────────┘

┌──────────────┐
│ npm run lint │  ← Code Quality
└──────────────┘

┌──────────────────────┐
│ npm run build        │  ← Production Build
│ ├─ tsc -b (TypeScript)
│ └─ vite build
└──────────────┬───────┘
               │
               ▼
┌──────────────────────┐
│ dist/                │  ← Build Output
│ ├─ index.html
│ ├─ assets/
│ │  ├─ index-*.css
│ │  └─ index-*.js
│ └─ (other assets)
└──────────────┬───────┘
               │
               ▼
┌──────────────────────────────┐
│ npm run deploy               │  ← Deploy to Cloudflare
│ └─ wrangler pages deploy dist
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│ Live on Cloudflare Pages     │
│ 🌍 https://your-domain.pages.dev
└──────────────────────────────┘
```

## File Organization

```
src/
├── api/                    # External API calls
│   └── index.ts            # Simpsons API service
│
├── components/             # UI Components
│   ├── Home.tsx            # Home page component
│   ├── Home.stories.tsx    # Storybook story
│   ├── SearchResults.tsx   # Search page
│   ├── SearchResults.stories.tsx
│   ├── CharacterDetails.tsx
│   └── CharacterDetails.stories.tsx
│
├── context/                # Global state
│   └── CharactersContext.tsx
│
├── mocks/                  # Testing mocks
│   └── handlers.ts         # MSW handlers
│
├── types/                  # TypeScript types
│   └── index.ts            # Interfaces
│
├── __tests__/              # Tests
│   └── api.test.ts         # Unit tests
│
├── App.tsx                 # Main app component
├── main.tsx                # Entry point
├── index.css               # Global styles
└── App.css                 # App-specific styles
```

## Tech Stack Visualization

```
                    React 19
                       ▲
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   React Router    TypeScript    Tailwind CSS
        │              │              │
        └──────────────┼──────────────┘
                       │
                    Vite 7

        ┌──────────────────────────┐
        │   Development Tools      │
        ├──────────────────────────┤
        │ • Storybook (docs)       │
        │ • Vitest (testing)       │
        │ • MSW (API mocking)      │
        │ • ESLint (linting)       │
        │ • TypeScript (types)     │
        └──────────────────────────┘

        ┌──────────────────────────┐
        │   Production Ready       │
        ├──────────────────────────┤
        │ • Wrangler (deploy)      │
        │ • Cloudflare Pages       │
        │ • Optimized builds       │
        └──────────────────────────┘
```

---

This architecture ensures:

- ✅ Clean separation of concerns
- ✅ Reusable components
- ✅ Easy testing with mocks
- ✅ Type safety throughout
- ✅ Scalable design
- ✅ Production-ready code
