#!/bin/bash

# Medigram iOS Build Script
# This script automates the iOS IPA build process (macOS only)

set -e

echo "=========================================="
echo "🚀 Medigram iOS Build Script"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if on macOS
if [[ ! "$OSTYPE" == "darwin"* ]]; then
    echo -e "${RED}✗ This script only works on macOS${NC}"
    echo "  iOS development requires Xcode which is only available on Mac"
    exit 1
fi

echo -e "${YELLOW}✓ Running on macOS${NC}"

# Check prerequisites
echo -e "${YELLOW}✓ Checking prerequisites...${NC}"

if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found. Please install Node.js 16+${NC}"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm not found. Please install npm${NC}"
    exit 1
fi

if ! command -v xcode-select &> /dev/null; then
    echo -e "${RED}✗ Xcode not found. Please install Xcode${NC}"
    exit 1
fi

if ! command -v pod &> /dev/null; then
    echo -e "${YELLOW}⚠ CocoaPods not found. Installing...${NC}"
    sudo gem install cocoapods
fi

echo -e "${GREEN}✓ Prerequisites OK${NC}"

# Step 1: Build web app
echo ""
echo -e "${YELLOW}Step 1: Building web app...${NC}"
npm run build

if [ ! -d "build" ]; then
    echo -e "${RED}✗ Build failed - build directory not found${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Web app built successfully${NC}"

# Step 2: Sync with Capacitor
echo ""
echo -e "${YELLOW}Step 2: Syncing with Capacitor...${NC}"
npx cap sync ios

if [ ! -d "ios" ]; then
    echo -e "${RED}✗ Capacitor sync failed - ios directory not found${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Synced successfully${NC}"

# Step 3: Install CocoaPods
echo ""
echo -e "${YELLOW}Step 3: Installing CocoaPods dependencies...${NC}"
cd ios/App
pod install
cd ../../
echo -e "${GREEN}✓ CocoaPods installed${NC}"

# Step 4: Open in Xcode
echo ""
echo -e "${YELLOW}Step 4: Opening Xcode...${NC}"
echo "Note: Follow these steps in Xcode:"
echo "  1. Check signing configuration: Signing & Capabilities tab"
echo "  2. Select your Apple Developer Team if needed"
echo "  3. Select Generic iOS Device (top left)"
echo "  4. Click Product → Archive"
echo "  5. Wait for archive to complete"
echo "  6. Click Distribute App"
echo "  7. Follow distribution prompts"
echo ""

npm run cap:build:ios

echo ""
echo -e "${GREEN}✓ iOS build process started${NC}"
echo "  Project opened in Xcode"
echo ""
echo "After building and exporting, your IPA will be at:"
echo "  [Your chosen location]/App.ipa"
echo ""
echo "Next: Upload to App Store Connect via Transporter app"
echo ""
