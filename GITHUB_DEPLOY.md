# Deploy to Vercel via GitHub

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in:
   - Repository name: `sui-community-canvas` (or your preferred name)
   - Description: "Sui Community Canvas - A dApp on Sui Mainnet"
   - Visibility: **Public** (for free Vercel hosting) or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

## Step 2: Push Your Code to GitHub

Run these commands in your terminal:

```bash
# Make sure you're in the project root
cd /Users/liewjiajun/community_canvas

# Commit your code (if not already committed)
git commit -m "Initial commit: Sui Community Canvas"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/sui-community-canvas.git

# Or if using SSH:
# git remote add origin git@github.com:YOUR_USERNAME/sui-community-canvas.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** If you get authentication errors, you may need to:
- Use a Personal Access Token instead of password
- Set up SSH keys for GitHub
- Use GitHub CLI: `gh auth login`

## Step 3: Deploy to Vercel via GitHub

1. **Go to [vercel.com](https://vercel.com)**
   - Sign in with your GitHub account (recommended)
   - Or create a new account and connect GitHub

2. **Click "Add New Project"**

3. **Import your repository:**
   - You'll see a list of your GitHub repositories
   - Find `sui-community-canvas` and click **"Import"**

4. **Configure Project Settings:**
   
   Vercel should auto-detect Vite, but verify these settings:
   
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** `web` ⚠️ **IMPORTANT!**
   - **Build Command:** `npm run build` (or leave default)
   - **Output Directory:** `dist` (or leave default)
   - **Install Command:** `npm install` (or leave default)
   - **Node.js Version:** 18.x (or latest LTS)

5. **Environment Variables** (if needed):
   - Add any environment variables your app needs
   - For now, you likely don't need any

6. **Click "Deploy"**

## Step 4: Wait for Deployment

- Vercel will:
  - Install dependencies
  - Build your app
  - Deploy to production
  - Give you a URL like: `https://sui-community-canvas.vercel.app`

## Step 5: Automatic Deployments

From now on:
- **Every push to `main` branch** = Automatic production deployment
- **Pull requests** = Preview deployments
- **Vercel Analytics** = Automatically enabled (we already added it!)

## Step 6: Custom Domain (Optional)

1. Go to your project in Vercel Dashboard
2. Click **Settings** → **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions

## Troubleshooting

### Build Fails

**Issue:** "Cannot find module" or build errors
- **Fix:** Check that `Root Directory` is set to `web`
- **Fix:** Verify `Build Command` is `npm run build`
- **Fix:** Check build logs in Vercel dashboard

### Wrong Directory

**Issue:** Vercel can't find package.json
- **Fix:** Set **Root Directory** to `web` in project settings

### Analytics Not Working

**Issue:** Analytics shows no data
- **Fix:** Wait a few minutes after deployment
- **Fix:** Make sure you're visiting the Vercel URL (analytics only works on Vercel)

## Your Deployment URL

After deployment, you'll get:
- **Production:** `https://sui-community-canvas.vercel.app`
- **Preview URLs:** For each PR and branch

## Next Steps After Deployment

1. ✅ Test your live site
2. ✅ Connect your Sui wallet
3. ✅ Verify it connects to Mainnet
4. ✅ Share your dApp URL!

---

## Quick Commands Reference

```bash
# Push updates to GitHub (auto-deploys to Vercel)
git add .
git commit -m "Your commit message"
git push origin main

# Check deployment status
# Go to: vercel.com/dashboard
```




