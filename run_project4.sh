#!/bin/zsh
# ===========================================
# Run Project 4 - Risenova Website
# ===========================================

cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"

echo "🔥 Starting Project 4 - Risenova Website"
echo "=========================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "⚠️  Dependencies not installed"
    echo ""
    echo "Trying to install dependencies..."
    echo ""
    
    # Clear proxy if exists
    pnpm config delete proxy 2>/dev/null
    pnpm config delete https-proxy 2>/dev/null
    
    # Try pnpm first
    echo "Method 1: Using pnpm..."
    pnpm install 2>&1 | tail -10
    
    # If pnpm fails, try npm
    if [ $? -ne 0 ] || [ ! -d "node_modules" ]; then
        echo ""
        echo "Method 2: Using npm..."
        npm install 2>&1 | tail -10
    fi
fi

# Check if installation succeeded
if [ ! -d "node_modules" ]; then
    echo ""
    echo "⚠️  Installation failed - Network issue"
    echo ""
    echo "Solutions:"
    echo "1. Check internet connection"
    echo "2. Try: npm install (instead of pnpm)"
    echo "3. Check proxy settings: pnpm config list"
    echo "4. Clear proxy: pnpm config delete proxy"
    exit 1
fi

echo ""
echo "✅ Dependencies installed"
echo ""

# Create .env.local if not exists
if [ ! -f ".env.local" ]; then
    echo "Creating .env.local..."
    cat > .env.local << 'EOF'
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000
EOF
    echo "✅ .env.local created"
fi

echo ""
echo "🚀 Starting development server..."
echo ""
echo "Website will be available at:"
echo "  - English: http://localhost:3000/en"
echo "  - Japanese: http://localhost:3000/ja"
echo "  - Bengali: http://localhost:3000/bn"
echo ""
echo "Press Ctrl+C to stop"
echo ""

# Start dev server
pnpm dev || npm run dev

