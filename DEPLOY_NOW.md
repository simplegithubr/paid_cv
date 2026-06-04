# ⚡ VERCEL DEPLOYMENT - Step by Step

## Your GitHub repo is ready: 
https://github.com/simplegithubr/paid_cv

---

## OPTION 1: Deploy via Vercel Dashboard (EASIEST - 5 min)

### Step 1: Go to Vercel
Open: https://vercel.com/signup

### Step 2: Sign Up/Login
- Click "Continue with GitHub"
- Authorize Vercel to access your GitHub

### Step 3: Import Project
1. Click "Add New..." button (top right)
2. Click "Project"
3. Find "paid_cv" in your repository list
4. Click "Import"

### Step 4: Configure (Auto-detected, just verify)
- Framework Preset: Next.js ✅
- Root Directory: ./
- Build Command: npm run build (auto)
- Output Directory: .next (auto)

### Step 5: Deploy
- Click "Deploy" button
- Wait 2-3 minutes
- Done! 🎉

Your site will be live at:
https://paid-cv-xxxxx.vercel.app

---

## OPTION 2: Deploy via CLI (Alternative)

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

---

## After Deployment:

✅ Your live URL will be: https://paid-cv-xxxxx.vercel.app
✅ Free HTTPS/SSL certificate
✅ Global CDN (fast worldwide)
✅ Automatic deployments on git push

---

## Test Your Live Site:

1. Visit your Vercel URL
2. Test all pages:
   - Homepage
   - /basic (FREE CV)
   - /professional?paid=true (test PDF)
   - /executive?paid=true (test color picker + PDF)
   - /checkout/professional (test WhatsApp button)
   - /checkout/executive

3. Test on mobile phone

---

## Important: Update WhatsApp Number!

Before marketing, update your WhatsApp number in:
- app/checkout/professional/page.tsx (line 34)
- app/checkout/executive/page.tsx (line 34)

Change: 923001234567 → YOUR_NUMBER

Then push again:
```bash
git add .
git commit -m "Updated WhatsApp number"
git push
```

Vercel will auto-deploy in 1-2 minutes!

---

## Ready to Launch! 🚀

After deployment:
✅ Share your Vercel URL
✅ Post in Facebook groups
✅ Share on WhatsApp/Instagram
✅ Start making money!
