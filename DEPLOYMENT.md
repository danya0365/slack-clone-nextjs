# 🚀 Deployment Guide

Complete guide for deploying Slack Clone to production

---

## 📋 Pre-deployment Checklist

- [ ] Run all tests locally
- [ ] Check TypeScript compilation (`npm run type-check`)
- [ ] Run linter (`npm run lint`)
- [ ] Test production build locally (`npm run build && npm start`)
- [ ] Set up Supabase project
- [ ] Run database migrations
- [ ] Set up Storage bucket and policies
- [ ] Configure environment variables
- [ ] Test file uploads
- [ ] Test real-time features

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Zero-config deployment for Next.js
- Automatic HTTPS
- Global CDN
- Edge functions support
- Built-in CI/CD

#### Steps:

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or deploy via Vercel Dashboard
# 1. Go to vercel.com
# 2. Import your GitHub repository
# 3. Configure environment variables
# 4. Deploy
```

3. **Environment Variables on Vercel**

Go to Project Settings → Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

4. **Custom Domain (Optional)**
- Add your domain in Vercel Dashboard
- Configure DNS records
- SSL is automatic

---

### Option 2: Netlify

1. **Install Netlify CLI**
```bash
npm i -g netlify-cli
```

2. **Build Command**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod
```

4. **Environment Variables**

Add in Netlify Dashboard → Site settings → Environment variables

---

### Option 3: Docker

1. **Create Dockerfile**

```dockerfile
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000

CMD ["node", "server.js"]
```

2. **Docker Compose (with Supabase)**

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
    depends_on:
      - supabase
```

3. **Build & Run**
```bash
docker build -t slack-clone .
docker run -p 3000:3000 slack-clone
```

---

## 🗄️ Database Setup (Supabase)

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details
4. Wait for provisioning (~2 minutes)

### 2. Get API Credentials

1. Go to Project Settings → API
2. Copy:
   - `Project URL`
   - `anon public` key

### 3. Run Migrations

**Option A: Using Supabase CLI**

```bash
# Install Supabase CLI
npm i -g supabase

# Login
supabase login

# Link project
supabase link --project-ref <your-project-ref>

# Push migrations
supabase db push
```

**Option B: Manual via SQL Editor**

1. Go to SQL Editor in Supabase Dashboard
2. Run migrations in order:
   - `20250103000001_create_profiles.sql`
   - `20250103000002_create_workspaces.sql`
   - `20250103000003_create_channels.sql`
   - `20250103000004_create_messages.sql`
   - `20250103000005_create_conversations.sql`
   - `20250103000006_create_storage_bucket.sql`
   - `20250103000007_create_storage_policies.sql`
   - `20250103000008_create_file_attachments.sql`

### 4. Verify Database

```sql
-- Check tables
SELECT tablename FROM pg_tables 
WHERE schemaname = 'public';

-- Check storage bucket
SELECT * FROM storage.buckets WHERE name = 'uploads';

-- Check policies
SELECT * FROM pg_policies 
WHERE schemaname = 'storage';
```

---

## 📁 Storage Setup

### Verify Storage Bucket

1. Go to Storage in Supabase Dashboard
2. Check `uploads` bucket exists
3. Verify policies:
   - ✅ Allow authenticated uploads
   - ✅ Allow public read
   - ✅ Allow owner delete

### Test Upload

```bash
# Upload test file
curl -X POST \
  https://your-project.supabase.co/storage/v1/object/uploads/test.txt \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: text/plain" \
  --data-binary @test.txt
```

---

## 🔒 Security Checklist

### Environment Variables
- [ ] Never commit `.env.local` to Git
- [ ] Use environment variables for all secrets
- [ ] Different keys for dev/staging/prod

### Supabase Security
- [ ] Enable Row-Level Security (RLS) on all tables
- [ ] Review all RLS policies
- [ ] Limit file upload sizes
- [ ] Validate file types server-side
- [ ] Enable rate limiting

### Next.js Security
- [ ] Enable HTTPS in production
- [ ] Set secure headers
- [ ] Implement CSRF protection
- [ ] Sanitize user inputs

---

## ⚡ Performance Optimization

### Before Deployment

1. **Enable Next.js optimizations**
```javascript
// next.config.ts
module.exports = {
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  reactStrictMode: true,
}
```

2. **Optimize images**
- Use Next.js Image component
- Set proper width/height
- Use WebP format

3. **Code splitting**
- Dynamic imports for heavy components
- Route-based splitting (automatic)

4. **Caching**
- Configure CDN caching
- Use Supabase caching
- Implement service worker (PWA)

---

## 📊 Monitoring & Analytics

### Recommended Tools

1. **Vercel Analytics** (if using Vercel)
```bash
npm install @vercel/analytics
```

2. **Sentry** (Error tracking)
```bash
npm install @sentry/nextjs
```

3. **Google Analytics** (Usage tracking)

4. **Supabase Logs**
- Enable query logs
- Monitor realtime connections
- Track storage usage

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Type check
        run: npm run type-check
        
      - name: Lint
        run: npm run lint
        
      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.SUPABASE_ANON_KEY }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 🧪 Testing Production

### Pre-launch Testing

1. **Functionality Testing**
- [ ] User signup/login
- [ ] Create workspace
- [ ] Create channel
- [ ] Send messages
- [ ] File uploads
- [ ] Real-time updates
- [ ] Search functionality
- [ ] Edit/Delete messages
- [ ] Reactions
- [ ] Direct messages

2. **Performance Testing**
```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun --collect.url=https://your-site.com
```

3. **Load Testing**
```bash
# Use Artillery or K6
npm install -g artillery
artillery quick --count 10 --num 20 https://your-site.com
```

---

## 🚨 Troubleshooting

### Common Issues

**1. Supabase Connection Error**
```
Error: Invalid Supabase URL or Key
```
**Fix:** Check environment variables are set correctly

**2. Storage Upload Failed**
```
Error: Storage bucket not found
```
**Fix:** Run storage migrations, verify bucket exists

**3. Real-time Not Working**
```
Error: Realtime connection failed
```
**Fix:** Check Supabase Realtime is enabled in dashboard

**4. Build Failed**
```
Error: Type check failed
```
**Fix:** Run `npm run type-check` locally, fix errors

---

## 📈 Scaling Considerations

### When to Scale

- \> 1000 concurrent users
- \> 10,000 messages/day
- \> 100GB storage used

### Scaling Options

1. **Supabase**
   - Upgrade to Pro plan
   - Enable read replicas
   - Use connection pooling

2. **Vercel**
   - Upgrade to Pro plan
   - Enable Edge Functions
   - Use ISR caching

3. **Database**
   - Add indexes to frequently queried tables
   - Implement database partitioning
   - Use materialized views

---

## 📚 Post-Deployment

### Monitoring Checklist

- [ ] Set up error tracking (Sentry)
- [ ] Configure uptime monitoring
- [ ] Set up performance monitoring
- [ ] Enable Supabase logs
- [ ] Configure alerts for errors
- [ ] Monitor storage usage
- [ ] Track realtime connections

### Backup Strategy

```bash
# Backup Supabase database
supabase db dump > backup_$(date +%Y%m%d).sql

# Automate with cron (daily at 2 AM)
0 2 * * * cd /path/to/project && supabase db dump > backup_$(date +\%Y\%m\%d).sql
```

---

## 🎯 Launch Checklist

- [ ] All tests passing
- [ ] Database migrations complete
- [ ] Storage configured correctly
- [ ] Environment variables set
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Monitoring tools enabled
- [ ] Backup strategy in place
- [ ] Error tracking configured
- [ ] Performance optimized
- [ ] Security reviewed
- [ ] Documentation updated

---

**Ready to deploy! 🚀**

For issues or questions, refer to:
- [README.md](./README.md)
- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [STORAGE_SETUP.md](./STORAGE_SETUP.md)

---

**Last Updated:** 2025-10-03  
**Version:** 1.0  
**Status:** Production Ready
