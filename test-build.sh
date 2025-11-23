#!/bin/bash

# Build Test Script for Restaurant Website
# This script tests if your build will succeed before deploying to Vercel

echo "🧪 Testing Build Before Deployment..."
echo "===================================="
echo ""

# Step 1: Clean old files
echo "📦 Step 1: Cleaning old files..."
rm -rf node_modules .next package-lock.json
echo "✅ Cleaned!"
echo ""

# Step 2: Install dependencies
echo "📥 Step 2: Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ ERROR: npm install failed!"
    echo "Check your internet connection and try again."
    exit 1
fi
echo "✅ Dependencies installed!"
echo ""

# Step 3: Run build
echo "🔨 Step 3: Building application..."
npm run build
if [ $? -ne 0 ]; then
    echo ""
    echo "❌ BUILD FAILED!"
    echo "===================================="
    echo "Your build has errors. Fix them before deploying to Vercel."
    echo "Check the error message above for details."
    exit 1
fi
echo "✅ Build successful!"
echo ""

# Success!
echo "🎉 SUCCESS!"
echo "===================================="
echo "Your build works! You can now deploy to Vercel."
echo ""
echo "Next steps:"
echo "1. git add ."
echo "2. git commit -m \"Ready for deployment\""
echo "3. git push"
echo ""
echo "Vercel will automatically deploy your changes!"

