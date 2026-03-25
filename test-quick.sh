#!/bin/bash

# Quick Start Testing Script for Coqui TTS API
# Run this to verify your API is working correctly

echo "🚀 Coqui TTS API - Quick Test"
echo "================================"
echo ""

BASE_URL="http://localhost:3000"

# Check if server is running
echo "Checking if server is running..."
response=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/health)

if [ "$response" != "200" ]; then
    echo "❌ Server not responding on $BASE_URL"
    echo "👉 Start the server first: npm start"
    exit 1
fi

echo "✅ Server is running!"
echo ""

# Test 1: Health Check
echo "📊 Test 1: Health Check"
curl -s $BASE_URL/health | jq '.'
echo ""

# Test 2: Get Voices
echo "🎤 Test 2: Available Voices"
curl -s $BASE_URL/voices | jq '.count, .voices[].name'
echo ""

# Test 3: Generate Speech
echo "🔊 Test 3: Generate Speech (Free Tier)"
result=$(curl -s -X POST $BASE_URL/tts \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello! This is a test.",
    "voice_id": "default",
    "language": "en"
  }')

echo "$result" | jq '.success, .metadata.characters, .metadata.cost'
echo ""

# Test 4: Pricing Info
echo "💰 Test 4: Pricing Information"
curl -s $BASE_URL/pricing | jq '.pricing.model'
echo ""

echo "================================"
echo "✅ All quick tests completed!"
echo ""
echo "📝 Try these manual tests:"
echo ""
echo "1. Get all voices:"
echo "   curl $BASE_URL/voices"
echo ""
echo "2. Generate speech with custom voice:"
echo "   curl -X POST $BASE_URL/tts \\"
echo "     -H 'Content-Type: application/json' \\"
echo "     -d '{\"text\": \"Your text here\", \"voice_id\": \"female_en\"}'"
echo ""
echo "3. Test with Pro tier pricing:"
echo "   curl -X POST $BASE_URL/tts \\"
echo "     -H 'Content-Type: application/json' \\"
echo "     -H 'X-RapidAPI-Key: pro_test_key' \\"
echo "     -d '{\"text\": \"Longer text to test pricing...\"}'"
echo ""
echo "🌐 Ready to deploy? Follow DEPLOYMENT_GUIDE.md"
echo ""
