# 🚀 Deployment Guide - Vercel

## Complete Step-by-Step Deployment

### Step 1: Create Vercel Account

1. Go to https://vercel.com/signup
2. Sign up with GitHub (recommended) or email
3. Free plan is sufficient for this project

---

### Step 2: Install Vercel CLI (Optional but Recommended)

```bash
# Install globally
npm install -g vercel

# Login
vercel login
```

---

### Step 3: Deploy via GitHub (Easiest Method)

#### 3.1: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial CV Maker deployment"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/cv-maker.git
git branch -M main
git push -u origin main
```

#### 3.2: Import to Vercel

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** ./
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** .next (auto-detected)
   - **Install Command:** `npm install` (auto-detected)

5. Click "Deploy"

**That's it!** Your site will be live in 2-3 minutes.

---

### Step 4: Deploy via Vercel CLI (Alternative)

```bash
# In your project directory
cd E:\cv_web_paid

# Deploy
vercel

# Follow prompts:
# - Setup and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? cv-maker (or your choice)
# - Directory? ./
# - Override settings? No

# Production deployment
vercel --prod
```

---

## Post-Deployment Setup

### 1. Get Your URLs

After deployment, you'll get:
- **Preview URL:** `https://cv-maker-xxxxx.vercel.app`
- **Production URL:** `https://cv-maker.vercel.app`

### 2. Update WhatsApp Number

Edit checkout pages to add your WhatsApp number:

**File:** `app/checkout/professional/page.tsx` (line ~34)
```typescript
// Replace with your WhatsApp number
window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
//                      ^^^^^^^^^^^^^ Change this
```

**File:** `app/checkout/executive/page.tsx` (line ~34)
```typescript
// Replace with your WhatsApp number
window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
//                      ^^^^^^^^^^^^^ Change this
```

### 3. Test Payment Flow

1. **Professional CV:**
   - Visit: `https://your-url.vercel.app/checkout/professional`
   - Fill form
   - Test WhatsApp button
   - After payment, send: `https://your-url.vercel.app/professional?paid=true`

2. **Executive CV:**
   - Visit: `https://your-url.vercel.app/checkout/executive`
   - Fill form
   - Test WhatsApp button
   - After payment, send: `https://your-url.vercel.app/executive?paid=true`

---

## Custom Domain (Optional)

### Add Your Own Domain

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain (e.g., `mycvmaker.com`)
3. Update DNS records (Vercel provides instructions)
4. SSL certificate is automatic

**Cost:** Domain registration only (Rs 500-2000/year)

---

## Environment Variables (Future)

When you add payment gateway:

1. Go to Vercel Dashboard → Project → Settings → Environment Variables
2. Add:
   - `JAZZCASH_MERCHANT_ID`
   - `JAZZCASH_SECRET_KEY`
   - etc.

---

## Automatic Updates

With GitHub integration:
- Push to GitHub → Auto-deploys to Vercel
- No manual redeployment needed

```bash
# Make changes
git add .
git commit -m "Updated checkout page"
git push

# Vercel automatically deploys in 1-2 minutes
```

---

## Monitoring & Analytics

### Built-in Vercel Analytics

1. Go to Project → Analytics
2. See:
   - Page views
   - Top pages
   - Traffic sources
   - Performance metrics

### Enable Vercel Analytics (Free Tier)

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## Troubleshooting

### Build Fails

```bash
# Test build locally first
npm run build

# Check for errors
# Fix them, then deploy again
```

### Environment Variables Not Working

- Make sure they're added in Vercel Dashboard
- Redeploy after adding env vars

### 404 on Some Pages

- Check `app/` directory structure
- Make sure all pages have `page.tsx` files

---

## Performance Optimization

### Image Optimization

Next.js automatically optimizes images. Use:
```typescript
import Image from 'next/image';

<Image src="/logo.png" width={200} height={200} alt="Logo" />
```

### Caching

Vercel automatically caches static assets. No configuration needed.

---

## Cost Breakdown

**Vercel Free Plan Includes:**
- ✅ Unlimited deployments
- ✅ SSL certificate
- ✅ 100GB bandwidth/month
- ✅ Automatic scaling
- ✅ Global CDN

**When to Upgrade:**
- > 100GB bandwidth/month
- Need team collaboration
- Want advanced analytics

**Pro Plan:** $20/month (only if needed)

---

## Security Checklist

✅ HTTPS (automatic with Vercel)  
✅ Environment variables (for API keys)  
✅ No sensitive data in client-side code  
✅ Rate limiting (add if needed)

---

## Backup Strategy

1. **Code:** GitHub (automatic backup)
2. **Deployments:** Vercel keeps all deployment history
3. **Rollback:** One-click rollback in Vercel dashboard

---

## Next Steps After Deployment

1. ✅ Test all pages
2. ✅ Update WhatsApp number
3. ✅ Share links with first customers
4. ✅ Monitor analytics
5. ✅ Collect feedback
6. 🔜 Add payment gateway integration
7. 🔜 Add email notifications
8. 🔜 Add customer dashboard

---

## Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Vercel Support:** support@vercel.com

---

**Ready to Deploy?** 🚀

Run: `vercel` or connect GitHub repository!
