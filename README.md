# IdeaAudit

AI-powered startup idea validator platform. Get comprehensive market analysis, competitive insights, and actionable feedback from AI.

## Features

- **Market Analysis** - TAM, growth rate, trends, opportunities
- **Competitive Landscape** - Competitor analysis & differentiation strategies
- **Phase Breakdown** - Clear roadmap from MVP to launch
- **Tech Stack Recommendations** - Best technologies for your project
- **Risk Assessment** - Technical, market, and financial risks
- **PDF Reports** - Professional 15+ page documentation

## Tech Stack

- TanStack Start (file-based routing)
- shadcn/ui components
- tRPC for type-safe APIs
- TanStack Query for data fetching
- Drizzle ORM + PostgreSQL
- Tailwind CSS v4
- Framer Motion animations

## Setup

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build
```

## Environment Variables

```bash
# .env.local
DATABASE_URL="postgresql://..."
OPENAI_API_KEY="sk-..."
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm test` | Run tests |
| `pnpm lint` | Lint code |
| `pnpm format` | Format code |
| `pnpm db:push` | Push database changes |
| `pnpm db:studio` | Open Drizzle Studio |

## Project Structure

```
src/
├── components/     # UI components
│   ├── ui/         # shadcn components
│   ├── layout/     # Header, Footer
│   ├── landing/    # Landing sections
│   ├── pricing/    # Pricing components
│   └── auth/       # Auth forms
├── lib/            # Utils & constants
├── routes/         # File-based routing
└── styles.css      # Global styles
```

See [claude.md](./claude.md) for detailed development guidelines.

## License

MIT
