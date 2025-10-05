# 🚀 Getting Started with GotScammed.org

This guide will help you set up and start developing the GotScammed.org website.

---

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn** / **pnpm**
- A code editor (we recommend [VS Code](https://code.visualstudio.com/))
- **Git** for version control

---

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/gotscammed.org.git
cd gotscammed.org
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 15
- React 19
- Tailwind CSS
- Framer Motion
- Lucide React icons
- MDX support
- And more...

### 3. Set Up Environment Variables (Optional)

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Add other environment variables as needed
```

---

## 🏃 Running the Development Server

Start the development server with Turbopack:

```bash
npm run dev
```

The site will be available at:
- **Local**: http://localhost:3000
- **Network**: http://[your-ip]:3000

### Hot Reload

Any changes you make will automatically reload in the browser!

---

## 📁 Project Structure

```
gotscammed.org/
├── app/                    # Next.js pages (App Router)
│   ├── about/             # About page
│   ├── report/            # Report a scam page
│   ├── resources/         # Resources page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── layout/           # Header, Footer
│   ├── sections/         # Hero, ScamTypesGrid, etc.
│   └── ui/               # Button, Card, Badge
├── config/
│   └── site.ts           # Site configuration
├── lib/
│   └── utils/            # Utility functions
├── types/                # TypeScript types
└── content/              # MDX content (coming soon)
```

---

## 🎨 Key Features

### Custom Color Palette

All colors are prefixed with `asc-` (Anti-Scam Colors):

```tsx
// In Tailwind classes:
<div className="bg-asc-primary text-white">
<div className="text-asc-neutral-900">
<div className="border-asc-error">
```

### Available Colors:
- `asc-primary` - Calm Blue (#2563EB)
- `asc-accent` - Safe Green (#16A34A)
- `asc-warning` - Amber (#F59E0B)
- `asc-error` - Red (#DC2626)
- `asc-neutral-100` through `asc-neutral-900` - Grayscale

### UI Components

Import and use pre-built components:

```tsx
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

<Button variant="primary" size="lg">Click Me</Button>
<Card variant="bordered">
  <CardHeader>
    <CardTitle>Title Here</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>
```

---

## 🛠️ Development Workflow

### Creating a New Page

1. Create a new folder in `app/`:

```bash
mkdir app/new-page
```

2. Add a `page.tsx` file:

```tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Page",
  description: "Description here",
};

export default function NewPage() {
  return (
    <div className="min-h-screen bg-white">
      <h1>New Page</h1>
    </div>
  );
}
```

3. The page is now available at `/new-page`

### Adding a New Component

1. Create in appropriate folder:
   - `components/ui/` for reusable UI elements
   - `components/sections/` for page sections
   - `components/layout/` for layout components

2. Use TypeScript for type safety:

```tsx
import * as React from "react";

interface MyComponentProps {
  title: string;
  children: React.ReactNode;
}

export function MyComponent({ title, children }: MyComponentProps) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
```

---

## 🎯 Available Scripts

```bash
# Development
npm run dev          # Start dev server with Turbopack

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 🧪 Testing the Build

Before deploying, test the production build locally:

```bash
npm run build
npm run start
```

Visit http://localhost:3000 to view the production build.

---

## 📚 Adding Content

### MDX Content (Phase 2)

MDX files will be added to the `content/` directory:

```markdown
---
title: "Phishing Scams"
description: "How to recognize phishing attempts"
---

# Phishing Scams

Content here with **markdown** and React components!
```

---

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Use a different port
npm run dev -- -p 3001
```

### Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### TypeScript Errors

```bash
# Check types without running
npx tsc --noEmit
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy!

### Manual Deployment

```bash
npm run build
# Upload .next/, public/, and package.json to your server
npm run start
```

---

## 📖 Next Steps

1. ✅ Familiarize yourself with the project structure
2. ✅ Run the dev server and explore the site
3. 🔜 Add MDX content for scam types and guides
4. 🔜 Implement contact form with validation
5. 🔜 Add legal pages (Privacy, Terms, Cookies)
6. 🔜 Optimize images and performance
7. 🔜 Set up Vercel Analytics

---

## 💡 Tips

- **Use the color palette**: Stick to `asc-*` colors for consistency
- **Mobile-first**: Always check responsive design
- **Accessibility**: Use semantic HTML and ARIA labels
- **Performance**: Lazy load images and components when possible
- **SEO**: Add proper metadata to all pages

---

## 🆘 Need Help?

- 📧 Email: hello@gotscammed.org
- 📖 [Full Documentation](README.md)
- 🐛 [Report Issues](https://github.com/your-username/gotscammed.org/issues)

---

**Happy coding! 🎉**
