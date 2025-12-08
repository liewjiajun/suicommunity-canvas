#!/bin/bash

# Sui Community Canvas Deployment Script

set -e

echo "🚀 Starting deployment process..."
echo ""

# Frontend Build
echo "📦 Building frontend..."
cd web

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Building production bundle..."
npm run build

echo "✅ Frontend built successfully!"
echo "📁 Production files are in: web/dist/"
echo ""

cd ..

# Move Package Build
echo "🔨 Building Move package..."
sui move build

echo "✅ Move package built successfully!"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✨ Deployment ready!"
echo ""
echo "Frontend:"
echo "  → Upload 'web/dist/' to your hosting service"
echo "  → Or run: vercel --cwd web (if using Vercel)"
echo ""
echo "Move Contract:"
echo "  → Verify you're on Mainnet: sui client active-env"
echo "  → Check gas balance: sui client gas"
echo "  → Publish: sui client publish --gas-budget 100000000"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"




