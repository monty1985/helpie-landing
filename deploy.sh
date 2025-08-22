#!/bin/bash

# Helpie Landing Page Deployment Script

echo "🚀 Deploying Helpie Landing Page..."

# Stop and remove existing container if it exists
if docker ps -a | grep -q helpie-landing; then
    echo "Stopping existing helpie-landing container..."
    docker stop helpie-landing
    docker rm helpie-landing
fi

# Build the Docker image
echo "Building Docker image..."
docker build -t helpie-landing .

# Run the container
echo "Starting container on port 8010..."
docker run -d \
    --name helpie-landing \
    --network compose_helpie-network \
    -p 8010:3000 \
    --restart unless-stopped \
    helpie-landing

# Check if container is running
if docker ps | grep -q helpie-landing; then
    echo "✅ Helpie Landing Page is running!"
    echo "📍 Path: /Users/mohanakarthikeyan/Documents/Mohan/Projects/AI_LLM/helpie/helpie-landing"
    echo "🌐 Access URL: http://localhost:8010"
    echo "🔗 Network: compose_helpie-network"
    echo ""
    echo "Container details:"
    docker ps | grep helpie-landing
else
    echo "❌ Failed to start container. Check logs with: docker logs helpie-landing"
    exit 1
fi