#!/bin/bash

# TV Streaming App - Setup Script
# This script helps set up the development environment

echo "TV Streaming App - Setup Guide"
echo "================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo "✅ npm $(npm -v) detected"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "-----------"
echo "1. Start dev server:  npm run dev"
echo "2. Build for prod:    npm run build"
echo "3. Preview build:     npm run preview"
echo ""
echo "For more info, see README.md"
