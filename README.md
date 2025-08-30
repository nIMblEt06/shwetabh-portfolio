# Shwetabh Niket Portfolio

A modern, SEO-optimized portfolio website built with Astro, TypeScript, and Tailwind CSS.

## Features

- **Lightning Fast**: Built with Astro's static site generation for optimal performance
- **SEO Optimized**: Full meta tags, sitemap generation, and structured data
- **View Transitions**: Smooth page transitions with the View Transitions API
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Terminal Aesthetic**: Unique code editor and terminal-inspired design
- **Particle Animations**: Interactive particle background effects
- **TypeScript**: Full type safety across the project
- **Dark Theme**: Eye-friendly dark color scheme with accent colors

## Project Structure

```
portfolio/
├── src/
│   ├── components/     # Reusable Astro components
│   ├── layouts/        # Page layouts
│   ├── pages/          # Route pages
│   ├── data/           # TypeScript data files
│   ├── types/          # TypeScript type definitions
│   └── styles/         # Global styles
├── public/             # Static assets
└── dist/              # Built output
```

## Technology Stack

- **Framework**: Astro 5.x
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Font**: JetBrains Mono
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npx astro check
```

## Performance Metrics

- **Lighthouse Score**: 95+
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Total Blocking Time**: 0ms
- **Cumulative Layout Shift**: 0

## Customization

### Update Personal Information

1. Edit data files in `src/data/`:
   - `projects.ts` - Your projects
   - `experience.ts` - Work experience
   - `skills.ts` - Technical skills

2. Update site metadata in `astro.config.mjs`:
   ```javascript
   site: 'https://yourdomain.com'
   ```

3. Replace avatar in `public/assets/shwetabh-avatar.png`

### Color Scheme

Edit colors in `tailwind.config.mjs`:
```javascript
colors: {
  dark: '#0a0a0a',
  accent: '#ffb3ba',
  // ... more colors
}
```

## Content Management

### Adding Projects

Add new projects to `src/data/projects.ts`:
```typescript
{
  id: 'project-id',
  title: 'project name',
  description: 'short description',
  technologies: ['tech1', 'tech2'],
  category: 'web',
  year: '2025'
}
```

### Blog Posts

Create MDX files in `src/content/blog/` for blog posts with frontmatter:
```mdx
---
title: Post Title
date: 2025-01-01
tags: [tag1, tag2]
---
```

## Deployment

The site builds to static HTML/CSS/JS files in the `dist/` directory, which can be deployed to any static hosting service:

- Vercel
- Netlify  
- GitHub Pages
- Cloudflare Pages

## License

MIT
