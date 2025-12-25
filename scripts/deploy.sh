#!/bin/bash

# MindSpring30 Deployment Script
# Usage: ./scripts/deploy.sh [environment]

set -e

ENVIRONMENT=${1:-production}

echo "🚀 Deploying MindSpring30 to $ENVIRONMENT..."

# Build the application
echo "📦 Building application..."
npm run build

# Run tests (if available)
if [ -f "package.json" ] && grep -q '"test"' package.json; then
    echo "🧪 Running tests..."
    npm test || echo "⚠️ Tests skipped or failed"
fi

# Build Docker image
echo "🐳 Building Docker image..."
docker build -t mindspring30:latest .

# Tag for registry (customize as needed)
if [ "$ENVIRONMENT" = "production" ]; then
    docker tag mindspring30:latest mindspring30:$ENVIRONMENT
    echo "✅ Tagged as mindspring30:$ENVIRONMENT"
fi

echo "✅ Deployment build complete!"
echo ""
echo "To run locally:"
echo "  docker run -p 3000:80 mindspring30:latest"
echo ""
echo "Or with docker-compose:"
echo "  docker-compose up -d"
