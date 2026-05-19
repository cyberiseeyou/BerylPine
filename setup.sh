#!/bin/sh

# setup.sh - FULL AUTOMATED setup for Beryl-AX Pineapple UI
# Resilient Edition - Supports Standalone Pre-built mode

set -e # Exit on error

echo "------------------------------------------------"
echo "Beryl-AX Pineapple UI - Automated Setup"
echo "------------------------------------------------"

# Check if running as root
if [ "$(id -u)" -ne 0 ]; then
    echo "Error: This script must be run as root."
    exit 1
fi

# 1. Update and install basic system dependencies
echo "[1/6] Updating opkg and installing core tools..."
opkg update
opkg install bash curl wget tcpdump nmap aircrack-ng macchanger iw wireless-tools

# 2. Handle Storage & Entware Setup
echo "[2/6] Configuring storage and Entware..."

EXT_DIR=$(pwd)
STORAGE_ROOT=""

if [ -d "/tmp/mountd/disk1_part1" ]; then
    STORAGE_ROOT="/tmp/mountd/disk1_part1"
elif [ -d "/mnt/sda1" ]; then
    STORAGE_ROOT="/mnt/sda1"
elif [ -d "/mnt/mmcblk0p1" ]; then
    STORAGE_ROOT="/mnt/mmcblk0p1"
else
    echo "Error: No external storage detected. Next.js requires external storage."
    exit 1
fi

echo "Using external storage at: $STORAGE_ROOT"

# Create swap file (still good to have for general stability)
if [ ! -f "$STORAGE_ROOT/swapfile" ]; then
    echo "Creating 512MB swap file..."
    dd if=/dev/zero of="$STORAGE_ROOT/swapfile" bs=1M count=512
    chmod 600 "$STORAGE_ROOT/swapfile"
    mkswap "$STORAGE_ROOT/swapfile"
fi
swapon "$STORAGE_ROOT/swapfile" || echo "Swap already active"

# Setup Entware
if [ ! -f "/opt/bin/opkg" ]; then
    echo "Setting up/Repairing Entware on external storage..."
    if [ -d "/opt" ] && [ ! -L "/opt" ]; then
        mv /opt /opt.old || true
    fi
    rm -rf "$STORAGE_ROOT/entware"
    mkdir -p "$STORAGE_ROOT/entware"
    ln -sf "$STORAGE_ROOT/entware" /opt
    wget -O - http://bin.entware.net/aarch64-k3.10/installer/generic.sh | sh
fi

# Update PATH
export PATH="/opt/bin:/opt/sbin:$PATH"

# 3. Check for Standalone Build
if [ -f "./server.js" ]; then
    echo "------------------------------------------------"
    echo "STANDALONE BUILD DETECTED!"
    echo "Skipping heavy NPM install and Build steps."
    echo "------------------------------------------------"
    /opt/bin/opkg update
    /opt/bin/opkg install node
    
    echo "Setup Complete! Start with: PORT=8080 node server.js"
    exit 0
fi

# 4. Traditional Install (if no standalone found)
echo "[3/6] Installing Node.js 18+ via Entware..."
/opt/bin/opkg update
/opt/bin/opkg install node node-npm

echo "[4/6] Installing application dependencies..."
cd "$EXT_DIR"
rm -rf node_modules package-lock.json
npm install --no-package-lock

echo "[5/6] Building Next.js application..."
NODE_OPTIONS="--max-old-space-size=1024" npm run build

echo "------------------------------------------------"
echo "[6/6] SETUP COMPLETE!"
echo "Access at: http://$(uci get network.lan.ipaddr 2>/dev/null || echo "192.168.8.1"):8080"
echo "------------------------------------------------"
