#!/bin/sh

# setup.sh - FULL AUTOMATED setup for Beryl-AX Pineapple UI
# This script handles:
# 1. System tool dependencies
# 2. Node.js & NPM installation
# 3. NPM cache redirection to external storage
# 4. App dependency installation & Build

set -e # Exit on error

echo "------------------------------------------------"
echo "Beryl-AX Pineapple UI - Automated Setup"
echo "------------------------------------------------"

# 1. Update and install system dependencies
echo "[1/5] Updating opkg and installing tools..."
opkg update
opkg install bash curl wget tcpdump nmap aircrack-ng macchanger iw wireless-tools node node-npm

# 2. Handle Storage & NPM Cache
echo "[2/5] Configuring storage optimization and SWAP..."

# Try to find external mount point
EXT_DIR=$(pwd)
if [ -d "/tmp/mountd/disk1_part1" ]; then
    STORAGE_ROOT="/tmp/mountd/disk1_part1"
elif [ -d "/mnt/sda1" ]; then
    STORAGE_ROOT="/mnt/sda1"
else
    STORAGE_ROOT=$(dirname "$EXT_DIR")
fi

echo "Using external storage at: $STORAGE_ROOT"

# Create a swap file to prevent OOM errors during npm install/build
if [ ! -f "$STORAGE_ROOT/swapfile" ]; then
    echo "Creating 512MB swap file..."
    dd if=/dev/zero of="$STORAGE_ROOT/swapfile" bs=1M count=512
    chmod 600 "$STORAGE_ROOT/swapfile"
    mkswap "$STORAGE_ROOT/swapfile"
fi
swapon "$STORAGE_ROOT/swapfile" || echo "Swap already active"

# Redirect NPM cache to external storage to avoid ENOSPC errors
NPM_CACHE="$STORAGE_ROOT/.npm-cache"
mkdir -p "$NPM_CACHE"
npm config set cache "$NPM_CACHE" --global

# Clean up internal storage cache if it exists
if [ -d "/root/.npm" ]; then
    echo "Cleaning up internal flash cache..."
    rm -rf /root/.npm
fi

# 3. Install App Dependencies
echo "[3/5] Installing application dependencies (this may take a while)..."
cd "$EXT_DIR"
# Use --no-package-lock to avoid issues with different npm versions
npm install --no-package-lock

# 4. Build the Application
echo "[4/5] Building the Next.js application..."
npm run build

# 5. Final Instructions
echo "------------------------------------------------"
echo "[5/5] SETUP COMPLETE!"
echo "------------------------------------------------"
echo "You can now start the server with:"
echo "  npm run start -- -p 8080"
echo ""
echo "Access the UI at: http://192.168.8.1:8080"
echo "------------------------------------------------"
