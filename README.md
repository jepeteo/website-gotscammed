# 🛡️ GotScammed.org

**Professional scam awareness and prevention hub**

A trustworthy, calm, and accessible resource for recognizing, avoiding, and recovering from online scams. Built with Next.js 15, TypeScript, and Tailwind CSS.

---

## 📋 Project Overview

GotScammed.org is a multi-phase platform designed to help people worldwide protect themselves from scams:

- **Phase 1** (Current): Professional resource hub with guides, alerts, and reporting links
- **Phase 2** (Planned): Community-driven scam reporting and searchable database
- **Phase 3** (Future): AI-powered scam detection tools and browser extensions

### Design Philosophy

- **Trustworthy & Professional**: NGO-like aesthetic, backed by reputable sources
- **Calm & Accessible**: Minimal clutter, high legibility, mobile-first design
- **Empathetic**: Supportive tone, never judgmental
- **Guided Experience**: Subtle animations, clear CTAs, intuitive navigation

---

## 🚀 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 (CSS-first) |
| **UI Components** | Custom components with Shadcn/UI patterns |
| **Animations** | Framer Motion |
| **Content** | MDX |
| **Forms** | React Hook Form + Zod |
| **Icons** | Lucide React |
| **Deployment** | Vercel (recommended) |
| **Font** | Inter |

---

## 🎨 Color Palette

| Usage | Color | CSS Variable | Hex Code |
|-------|-------|--------------|----------|
| **Primary** | Calm Blue | `--asc-primary` | `#2563EB` |
| **Accent** | Safe Green | `--asc-accent` | `#16A34A` |
| **Warning** | Amber | `--asc-warning` | `#F59E0B` |
| **Error** | Red | `--asc-error` | `#DC2626` |
| **Neutral 100** | Light Gray | `--asc-neutral-100` | `#F9FAFB` |
| **Neutral 200** | Gray Border | `--asc-neutral-200` | `#E5E7EB` |
| **Neutral 600** | Dark Gray | `--asc-neutral-600` | `#4B5563` |
| **Neutral 900** | Almost Black | `--asc-neutral-900` | `#111827` |

---

## 📁 Project Structure

```
gotscammed.org/
├── app/                      # Next.js App Router pages
│   ├── about/               # About page
│   ├── alerts/              # Scam alerts (blog)
│   ├── contact/             # Contact form
│   ├── guides/              # Protection guides
│   ├── recovery/            # Recovery & coping resources
│   ├── report/              # Reporting channels
│   ├── resources/           # Tools & links
│   ├── scams/               # Scam types library
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles & color tokens
├── components/
│   ├── layout/              # Header, Footer, Navigation
│   ├── sections/            # Hero, ScamTypesGrid, AlertList
│   ├── ui/                  # Button, Card, Badge
│   └── forms/               # Form components
├── content/                 # MDX content
│   ├── scams/              # Scam type guides
│   ├── guides/             # Protection guides
│   ├── alerts/             # Scam alert posts
│   ├── resources/          # External resource links
│   └── legal/              # Privacy, Terms, Cookies
├── lib/
│   ├── utils/              # Utility functions (cn)
│   ├── validations/        # Zod schemas
│   └── seo/                # SEO utilities
├── hooks/                   # Custom React hooks
├── types/                   # TypeScript type definitions
├── config/
│   └── site.ts             # Site configuration
├── public/                  # Static assets
├── mdx-components.tsx       # MDX component overrides
├── next.config.ts           # Next.js config with MDX
└── package.json
```

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/gotscammed.org.git
cd gotscammed.org

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Available Scripts

```bash
npm run dev          # Start development server (Turbopack)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

---

## 📄 Key Pages

| Page | Route | Status |
|------|-------|--------|
| Homepage | `/` | ✅ Complete |
| About | `/about` | ✅ Complete |
| Scam Types | `/scams` | 🚧 Placeholder |
| Protection Guides | `/guides` | 🚧 Placeholder |
| Recovery & Coping | `/recovery` | 🚧 Placeholder |
| Scam Alerts | `/alerts` | 🚧 Placeholder |
| Report a Scam | `/report` | ✅ Complete |
| Resources | `/resources` | ✅ Complete |
| Contact | `/contact` | 🚧 Placeholder |

---

## 🧩 Component Library

### UI Components

- **Button**: 6 variants (primary, secondary, accent, warning, error, ghost)
- **Card**: With Header, Title, Description, Content, Footer
- **Badge**: For labels, tags, and status indicators

### Layout Components

- **Header**: Sticky navigation with mobile menu
- **Footer**: Links, social media, disclaimer
- **Hero**: Homepage hero with CTA buttons

### Section Components

- **ScamTypesGrid**: 8 common scam types with icons
- **AlertList**: Latest scam alert cards

---

## 🎯 Roadmap

### Phase 1: Professional Hub ✅ (Current)
- [x] Homepage with Hero
- [x] Scam Types overview
- [x] About page
- [x] Report page with official channels
- [x] Resources page
- [ ] Protection Guides (content)
- [ ] Recovery & Coping (content)
- [ ] Scam Alerts blog (content)
- [ ] Legal pages (Privacy, Terms, Cookies)

### Phase 2: Community Platform 🔜
- [ ] User-submitted scam reports (moderated)
- [ ] Searchable scam database
- [ ] Anonymous story sharing
- [ ] Newsletter signup
- [ ] Community forums

### Phase 3: AI & Tools 🔮
- [ ] AI Scam Checker (email/URL analysis)
- [ ] Browser extension
- [ ] Scam heatmap visualization
- [ ] Multi-language support (Greek, French, German)

---

## 🌍 SEO & Performance

- **Metadata**: Configured with OpenGraph and Twitter cards
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Core Web Vitals**: Optimized for LCP, CLS, FID
- **Accessibility**: WCAG 2.1 AA compliance target
- **Mobile-First**: Responsive design for all screen sizes

---

## 📝 Content Guidelines

When adding MDX content:

1. **Tone**: Calm, empathetic, professional
2. **Structure**: Clear headings, short paragraphs, bullet points
3. **Accuracy**: Cite sources, link to official authorities
4. **Actionable**: Provide clear next steps
5. **Non-judgmental**: Never blame victims

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## ⚖️ Legal & Disclaimer

**GotScammed.org is not a law enforcement agency or legal authority.** We provide educational resources only. For official scam reports, use the reporting channels linked on our [Report a Scam](/report) page.

---

## 📧 Contact

- **Email**: hello@gotscammed.org
- **Website**: [gotscammed.org](https://gotscammed.org)
- **Twitter**: [@gotscammed](https://twitter.com/gotscammed)

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

---

**Built with ❤️ to help protect consumers worldwide.**
