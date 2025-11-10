#!/bin/zsh
# ===========================================
# Start Project 4 - Quick Script
# ===========================================

# Add pnpm to PATH
export PATH="$HOME/.npm-global/bin:$PATH"

# Navigate to project (if not already)
cd "/home/risenovajapan/Japan Automation HR/project-4-risenova-website"

echo "🚀 Starting Project 4..."
echo ""

# Check pnpm
if ! command -v pnpm &> /dev/null; then
    echo "⚠️  pnpm not found, using full path..."
    ~/.npm-global/bin/pnpm dev
else
    echo "✅ pnpm found: $(which pnpm)"
    echo "✅ Version: $(pnpm --version)"
    echo ""
    echo "Starting dev server..."
    echo ""
    pnpm dev
fi

