#!/bin/bash

# Exit immediately if any command fails
set -e

PROJECT_ROOT=$(pwd)
TARGET_DIR="/var/www/spencerfrost"
PM2_APP_NAME="spencer-frost-portfolio"

echo "🚀 Starting native local deployment for Portfolio..."

# 1. Pull Latest Source
echo "Checking git status..."
git checkout master
git pull origin master

# 2. Install/Update Dependencies
echo "📦 Installing dependencies with pnpm..."
# Ensure corepack is enabled for pnpm
corepack enable
pnpm install --frozen-lockfile

# 3. Build & Rebuild Native Modules
echo "🏗️ Building project and rebuilding native modules..."
pnpm run build
pnpm rebuild better-sqlite3

# 4. Deploy to Server
# Since you are likely running this ON the server or have the directory 
# locally synced, we move the files to the target directory.
echo "🚚 Deploying files to $TARGET_DIR..."
sudo rsync -av --delete \
  --exclude='/node_modules' \
  --exclude='.pnpm-store' \
  --exclude='.git' \
  "$PROJECT_ROOT/" "$TARGET_DIR/"

# 5. Reload Application via PM2
echo "🔄 Reloading PM2 application: $PM2_APP_NAME"
cd "$TARGET_DIR"
pm2 reload ecosystem.config.cjs --only "$PM2_APP_NAME" || pm2 restart ecosystem.config.cjs --only "$PM2_APP_NAME"

echo "✅ Portfolio deployment complete!"