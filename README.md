# Creator Path App

A visual, interactive platform for creators, researchers, and educators to map their creative journey, track milestones, and generate beautiful documentation of their progress.

## Vision

Unlike traditional project management tools that force linear thinking, Creator Path App embraces the reality of creative work:

- **Non-linear**: Backtrack, branch, and loop naturally
- **Visual**: Spatial memory and connections over lists
- **Organic**: Discover your path as you go
- **Progressive**: Build on previous work and insights

## Features

### Current (MVP)
- ✅ Visual path creation and editing
- ✅ Interactive timeline visualization
- ✅ Milestone tracking with metadata
- ✅ Dark theme optimized for creators
- ✅ PDF export for portfolios and reports

### Coming Soon
- 🔲 Multiple view modes (Timeline, Graph, Kanban)
- 🔲 Advanced animations and transitions
- 🔲 Collaboration and sharing
- 🔲 AI-powered insights and suggestions
- 🔲 Template library for different use cases

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + DaisyUI
- **Forms**: React Hook Form
- **Animations**: Anime.js
- **PDF Export**: jsPDF
- **State Management**: React Context (scalable to Zustand)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd creator-path-app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── dashboard/         # Main workspace
├── components/
│   ├── ui/                # Reusable UI components
│   ├── path/              # Path visualization components
│   ├── forms/             # Form components
│   └── animations/        # Animation wrappers
├── lib/
│   ├── types.ts           # TypeScript definitions
│   ├── animations.ts      # Anime.js utilities
│   ├── pdf-generator.ts   # PDF export utilities
│   └── validators.ts      # Form validation
├── hooks/                 # Custom React hooks
└── styles/                # Global styles
```

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Data Model

### Path
```typescript
interface Path {
  id: string;
  title: string;
  description: string;
  nodes: PathNode[];
  connections: PathConnection[];
  createdAt: Date;
  updatedAt: Date;
}
```

### PathNode
```typescript
interface PathNode {
  id: string;
  title: string;
  description: string;
  type: 'milestone' | 'goal' | 'insight' | 'blocker';
  position: { x: number; y: number };
  date?: Date;
  metadata?: Record<string, any>;
}
```

## Use Cases

### For Researchers
- Map research trajectories and hypotheses
- Track literature review progress
- Document methodology evolution
- Generate research portfolio PDFs

### For Content Creators
- Plan content strategies across platforms
- Track audience growth milestones
- Visualize content series connections
- Create media kits and pitch decks

### For Educators
- Design course curricula visually
- Track student project progressions
- Document teaching philosophy evolution
- Generate professional development reports

## Contributing

Contributions are welcome! Please read our contributing guidelines first.

## License

MIT License - see LICENSE file for details

## Roadmap

### Phase 1: Foundation (Current)
- ✅ Project setup and configuration
- ✅ Base UI components
- 🔲 Landing page
- 🔲 Path creation workflow

### Phase 2: Core Features
- 🔲 Visual path editor
- 🔲 Animation system
- 🔲 PDF export

### Phase 3: Advanced Features
- 🔲 Multiple view modes
- 🔲 Data persistence
- 🔲 Sharing and collaboration

### Phase 4: Intelligence
- 🔲 AI-powered suggestions
- 🔲 Analytics and insights
- 🔲 Template marketplace

## Support

For questions or issues, please open a GitHub issue.

---

Built with ❤️ for creators, researchers, and visual thinkers everywhere.
