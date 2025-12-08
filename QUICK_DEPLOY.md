# Quick Deploy Guide

## Deploy Frontend to Vercel

### Method 1: Using Vercel CLI (Fastest)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy from the web directory**:
   ```bash
   cd web
   vercel
   ```
   
   Follow the prompts:
   - Link to existing project? No (first time) or Yes (if updating)
   - What's your project's name? `sui-community-canvas`
   - Which directory contains your code? `./` (current directory)
   - Override settings? No

4. **For production deployment**:
   ```bash
   vercel --prod
   ```

### Method 2: Using Vercel Dashboard (Git Integration)

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** and sign in

3. **Click "Add New Project"**

4. **Import your GitHub repository**

5. **Configure the project**:
   - Framework Preset: **Vite**
   - Root Directory: `web` (or leave as root if deploying from repo root)
   - Build Command: `npm run build` (or `cd web && npm run build` if root)
   - Output Directory: `dist` (or `web/dist` if root)
   - Install Command: `npm install` (or `cd web && npm install` if root)

6. **Click "Deploy"**

### Vercel will automatically:
- ✅ Build your app
- ✅ Deploy it
- ✅ Enable Analytics (since we added @vercel/analytics)
- ✅ Provide a production URL
- ✅ Set up automatic deployments on every git push

---

## Deploy Move Contract to Sui Mainnet

### Prerequisites:
```bash
# Install Sui CLI (if not already installed)
curl -fsSL https://get.sui.io | sh

# Verify installation
sui --version
```

### Steps:

1. **Switch to Mainnet**:
   ```bash
   sui client switch --env mainnet
   ```

2. **Verify your address and gas**:
   ```bash
   sui client active-address
   sui client gas
   ```
   Make sure you have SUI for gas fees!

3. **Update your address in Move.toml**:
   ```bash
   # Get your address
   sui client active-address
   ```
   
   Then edit `Move.toml` and replace `community_canvas = "0x0"` with your address.

4. **Build the package**:
   ```bash
   sui move build
   ```

5. **Publish to Mainnet**:
   ```bash
   sui client publish --gas-budget 100000000
   ```

6. **Save your Package ID** from the output - you'll need it!

---

## After Deployment

1. **Update frontend with Package ID** (if you published a contract):
   - Add Package ID to your frontend config
   - Redeploy frontend

2. **Test your live site**:
   - Visit your Vercel URL
   - Test wallet connection
   - Verify Mainnet network

3. **Monitor**:
   - Vercel Dashboard → Analytics tab
   - Sui Explorer for contract transactions




