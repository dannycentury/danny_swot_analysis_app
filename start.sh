#!/bin/bash
# Quick start script for the SWOT Analysis App

echo "🚀 Starting SWOT Analysis App..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Start the dev server
echo "🔥 Starting development server on http://localhost:5173"
echo ""
npm run dev
