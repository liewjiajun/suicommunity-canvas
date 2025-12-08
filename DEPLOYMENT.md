# Deployment Guide - Sui Community Canvas

This guide covers deploying both the frontend and the Move smart contract to Sui Mainnet.

## Prerequisites

1. **Node.js** (v18 or higher) - for frontend
2. **Sui CLI** - for deploying Move contracts
   ```bash
   # Install Sui CLI
   cargo install --locked --git https://github.com/MystenLabs/sui.git --branch devnet sui
   # Or use the install script:
   curl -fsSL https://get.sui.io | sh
   ```

3. **Sui Wallet** with Mainnet SUI for gas fees
4. **Git** - for version control

---

## Part 1: Frontend Deployment

### Step 1: Install Dependencies

```bash
cd web
npm install
```

### Step 2: Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### Step 3: Deploy Frontend

Choose one of these options:

#### Option A: Vercel (Recommended)

1. Install Vercel CLI (optional):
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```
   Or connect your GitHub repo at [vercel.com](https://vercel.com)

3. Set build command: `npm run build`
4. Set output directory: `dist`

#### Option B: Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

#### Option C: Cloudflare Pages

1. Connect your repo to Cloudflare Pages
2. Build command: `npm run build`
3. Output directory: `dist`

#### Option D: Manual (Static Hosting)

Upload the `dist` folder contents to any static hosting service:
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps
- Firebase Hosting

---

## Part 2: Move Contract Deployment

### Step 1: Setup Sui CLI for Mainnet

1. Check your Sui version:
   ```bash
   sui --version
   ```

2. Switch to Mainnet:
   ```bash
   sui client switch --env mainnet
   ```

3. Verify active address has Mainnet SUI:
   ```bash
   sui client active-address
   sui client gas
   ```

### Step 2: Configure Address in Move.toml

Before publishing, you need to set your address. Update `Move.toml`:

```toml
[addresses]
community_canvas = "0xYOUR_ADDRESS_HERE"  # Your Sui address
```

Or use the CLI to set it:
```bash
sui client active-address
# Copy the address, then update Move.toml
```

### Step 3: Build the Package

```bash
# From project root
sui move build
```

This validates your Move code without publishing.

### Step 4: Test (Optional but Recommended)

```bash
sui move test
```

### Step 5: Publish to Mainnet

**⚠️ IMPORTANT: Make sure you're on Mainnet and have sufficient SUI for gas fees!**

```bash
# Publish the package
sui client publish --gas-budget 100000000

# Or with more detailed output
sui client publish --gas-budget 100000000 --json
```

The output will include:
- **Package ID**: Unique identifier for your package
- **Transaction Digest**: Transaction hash
- **Created Objects**: Any objects created during publishing

### Step 6: Verify Publication

1. Check transaction on Sui Explorer:
   ```
   https://suiexplorer.com/transaction/<TRANSACTION_DIGEST>?network=mainnet
   ```

2. View your package:
   ```
   https://suiexplorer.com/object/<PACKAGE_ID>?network=mainnet
   ```

---

## Part 3: Update Frontend with Package ID

After deploying the contract, update your frontend with the Package ID:

1. Update `web/src/main.tsx` or create a config file:
   ```typescript
   // web/src/config.ts
   export const PACKAGE_ID = "0xYOUR_PACKAGE_ID_HERE";
   ```

2. Rebuild and redeploy the frontend.

---

## Quick Deploy Script

Create a deploy script for convenience:

```bash
#!/bin/bash
# deploy.sh

echo "Building frontend..."
cd web
npm install
npm run build
echo "Frontend built! Upload dist/ folder to your hosting service."

cd ..

echo ""
echo "Building Move package..."
sui move build

echo ""
echo "Ready to publish? Run:"
echo "sui client publish --gas-budget 100000000"
```

---

## Troubleshooting

### Frontend Issues

- **Build fails**: Check Node.js version (should be v18+)
- **Type errors**: Run `npm install` to ensure all dependencies are installed
- **Network errors**: Verify RPC URL in `src/main.tsx`

### Move Contract Issues

- **Build errors**: Check `Move.toml` dependencies point to correct framework version
- **Insufficient gas**: Ensure your address has enough SUI
- **Wrong network**: Verify you're on Mainnet with `sui client active-env`
- **Address mismatch**: Ensure address in `Move.toml` matches your active address

---

## Post-Deployment Checklist

- [ ] Frontend is accessible and loading
- [ ] Wallet connects successfully
- [ ] Network is set to Mainnet
- [ ] Move package published successfully
- [ ] Package ID recorded and added to frontend config
- [ ] Transaction visible on Sui Explorer
- [ ] Tested with a real wallet on Mainnet

---

## Security Notes

- **Never commit private keys** or `.sui` wallet files
- **Test on Testnet first** before Mainnet deployment
- **Verify gas estimates** before publishing large packages
- **Keep your Package ID** secure - it's your contract identifier




