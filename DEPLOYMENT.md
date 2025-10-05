# 🚀 Deployment Guide - GotScammed.org

Complete guide to deploying your GotScammed.org site to production.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- ✅ All pages load without errors locally
- ✅ Build completes successfully (`npm run build`)
- ✅ Environment variables are configured
- ✅ SEO metadata is complete
- ✅ Images are optimized
- ✅ Analytics are set up (optional)

---

## 🎯 Deployment Option 1: Vercel (Recommended)

### Why Vercel?
- **Built for Next.js** (same company that makes Next.js)
- **Zero configuration** needed
- **Automatic HTTPS** and SSL
- **Global CDN** for fast loading worldwide
- **Free tier** available

### Steps to Deploy

#### 1. Push to GitHub

```bash
cd /c/Projects/websites/gotscammed.org

# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit - GotScammed.org"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/gotscammed.org.git
git branch -M main
git push -u origin main
```

#### 2. Deploy to Vercel

**Option A: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your `gotscammed.org` repository
5. Vercel will auto-detect Next.js
6. Click "Deploy"
7. Done! ✅

**Option B: Using Vercel CLI**
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd /c/Projects/websites/gotscammed.org
vercel

# Follow the prompts
# For production deployment:
vercel --prod
```

#### 3. Configure Custom Domain (Optional)

1. In Vercel Dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `gotscammed.org`)
4. Update your DNS records as instructed
5. Vercel handles SSL automatically

#### 4. Set Environment Variables

In Vercel Dashboard:
1. Go to "Settings" → "Environment Variables"
2. Add:
   ```
   NEXT_PUBLIC_SITE_URL=https://gotscammed.org
   RESEND_API_KEY=your_resend_key (when you add email)
   ```

---

## 🎯 Deployment Option 2: Netlify

### Steps

1. **Build Settings**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

2. **Deploy**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   cd /c/Projects/websites/gotscammed.org
   netlify deploy --prod
   ```

---

## 🎯 Deployment Option 3: Self-Hosted (VPS/Server)

### Requirements
- Node.js 18+ installed
- PM2 (process manager)
- Nginx (reverse proxy)

### Steps

#### 1. Build the Project
```bash
cd /c/Projects/websites/gotscammed.org
npm run build
```

#### 2. Transfer Files to Server
```bash
# Upload these files/folders:
- .next/
- public/
- node_modules/
- package.json
- package-lock.json
- next.config.ts
```

#### 3. Install PM2
```bash
npm install -g pm2
```

#### 4. Start the App
```bash
# On your server
cd /path/to/gotscammed.org
npm install --production
pm2 start npm --name "gotscammed" -- start
pm2 save
pm2 startup
```

#### 5. Configure Nginx
```nginx
server {
    listen 80;
    server_name gotscammed.org www.gotscammed.org;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 6. SSL with Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d gotscammed.org -d www.gotscammed.org
```

---

## 🔧 Build Optimization

### Before Deploying

#### 1. Test Production Build Locally
```bash
npm run build
npm run start
```
Visit http://localhost:3000 to verify.

#### 2. Optimize Images
Convert images to WebP format and add to `public/images/`:
```bash
# Install image optimization tool
npm install -g sharp-cli

# Convert images
sharp -i input.png -o output.webp
```

#### 3. Check Bundle Size
```bash
npm run build

# Look for output like:
# Route (app)              Size
# ┌ ○ /                    142 kB
```

Large bundles? Consider:
- Code splitting
- Dynamic imports
- Removing unused dependencies

---

## 🔐 Environment Variables

Create `.env.production`:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://gotscammed.org

# Email (Resend) - Add when implementing contact form
RESEND_API_KEY=re_xxxxxxxxxxxx

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_VERCEL_ANALYTICS=true

# Database (Phase 2+)
# DATABASE_URL=postgresql://...
```

**Never commit `.env` files to Git!**

---

## 📊 Post-Deployment Setup

### 1. Analytics

**Vercel Analytics** (Recommended)
- Automatically enabled on Vercel
- Shows Core Web Vitals
- Real user monitoring

**Google Analytics**
```tsx
// Add to app/layout.tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
  strategy="afterInteractive"
/>
```

### 2. Search Console
1. Verify ownership at [search.google.com/search-console](https://search.google.com/search-console)
2. Submit sitemap: `https://gotscammed.org/sitemap.xml`
3. Request indexing for key pages

### 3. Monitoring
- **Uptime**: [UptimeRobot](https://uptimerobot.com/) (free)
- **Errors**: Vercel automatically monitors (or use Sentry)
- **Performance**: Lighthouse CI

---

## 🐛 Troubleshooting

### Build Fails on Vercel

**Check:**
1. Node.js version in `package.json`:
   ```json
   "engines": {
     "node": ">=18.0.0"
   }
   ```

2. Build command:
   ```
   npm run build
   ```

3. Output directory:
   ```
   .next
   ```

### 500 Internal Server Error

**Check:**
1. Environment variables are set
2. Database connections (if any)
3. API routes are working
4. Check Vercel logs

### CSS Not Loading

**Check:**
1. Tailwind config is correct
2. `globals.css` has `@tailwind` directives
3. PostCSS config is present
4. Clear browser cache

### Images Not Showing

**Check:**
1. Images are in `public/` directory
2. Paths start with `/` (e.g., `/images/logo.png`)
3. Image format is supported (jpg, png, webp, svg)

---

## 📝 Deployment Checklist

Before going live:

- [ ] Test all pages load
- [ ] Check mobile responsiveness
- [ ] Verify all links work
- [ ] Test forms (when implemented)
- [ ] Check SEO metadata
- [ ] Add favicon
- [ ] Set up 404 page
- [ ] Configure redirects (www → non-www or vice versa)
- [ ] Enable HTTPS
- [ ] Set up analytics
- [ ] Submit to search engines
- [ ] Test Core Web Vitals
- [ ] Create XML sitemap
- [ ] Add robots.txt

---

## 🎉 Post-Launch

### Week 1
- Monitor error logs
- Check analytics data
- Verify search console
- Test all functionality
- Gather initial feedback

### Month 1
- Add more content (scam guides, alerts)
- Implement contact form
- Start building backlinks
- Share on social media
- Monitor performance metrics

---

## 📞 Support

If you encounter issues:
1. Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
2. Check [Vercel Docs](https://vercel.com/docs)
3. Review error logs in deployment platform
4. Verify environment variables

---

## 🚀 Quick Deploy Commands

**Vercel (Easiest)**
```bash
npx vercel
```

**Netlify**
```bash
npx netlify deploy --prod
```

**Manual**
```bash
npm run build
npm run start
```

---

**Ready to deploy? Start with Vercel for the easiest experience!** 🎯

**Current Dev Server**: http://localhost:3000  
**After Deploy**: https://gotscammed.org

Good luck with your launch! 🎉
