# 🎤 Coqui TTS API - Text-to-Speech Service

A powerful, character-based pricing Text-to-Speech API powered by Coqui TTS. Perfect for AI agents, applications, and websites that need voice output capabilities.

## 🚀 Features

- **🎤 140+ Voices**: Massive voice library across 80+ languages
- **🌍 Global Coverage**: Support for 80+ languages worldwide
- **💰 Character-Based Pricing**: Pay only for what you use with transparent pricing tiers
- **⚡ High-Quality Models**: Coqui TTS state-of-the-art voices
- **🔊 Multiple Accents**: Regional variants for major languages
- **🚀 RapidAPI Ready**: Easy integration with RapidAPI marketplace
- **💸 Free Tier Available**: Get started for free with 1,000 characters per request

## 📖 Endpoints

### 1. GET /voices
Returns a list of all available voices.

**Response:**
```json
{
  "success": true,
  "count": 6,
  "voices": [
    {
      "id": "default",
      "name": "Default English",
      "language": "en",
      "gender": "neutral",
      "description": "Clear, neutral English voice"
    }
    // ... more voices
  ]
}
```

### 2. POST /tts
Converts text to speech and returns audio as base64.

**Request Headers:**
- `Content-Type: application/json`
- `X-RapidAPI-Key: your_api_key` (optional for tier detection)

**Request Body:**
```json
{
  "text": "Hello, this is a test!",
  "voice_id": "female_en",
  "language": "en"
}
```

**Response:**
```json
{
  "success": true,
  "audio": "base64_encoded_audio_data",
  "format": "mp3",
  "metadata": {
    "characters": 27,
    "voice_id": "female_en",
    "language": "en",
    "cost": "0.002700",
    "currency": "USD",
    "request_id": "unique-request-id"
  }
}
```

### 3. POST /tts/file
Converts text to speech and returns MP3 file directly.

**Request:** Same as POST /tts  
**Response:** Binary MP3 file download

### 4. GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "Coqui TTS API"
}
```

### 5. GET /pricing
Returns detailed pricing information.

## 💰 Pricing Tiers

| Tier | Character Limit | Price per Character | Example Cost |
|------|----------------|---------------------|--------------|
| **Free** | 1,000 chars/request | $0.00 | Free |
| **Basic** | 10,000 chars/request | $0.0001 | $1.00 for 10K chars |
| **Pro** | 100,000 chars/request | $0.00008 | $8.00 for 100K chars |
| **Enterprise** | Unlimited | $0.00005 | $5.00 for 100K chars |

### How It Works

1. **Choose Your Tier**: Select based on your usage needs
2. **Send Request**: POST text + voice preference
3. **Get Audio**: Receive high-quality MP3 instantly
4. **Pay Per Use**: Only pay for characters converted

## 🔧 Installation

### Local Setup

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Start the server
npm start
```

### Environment Variables

```env
PORT=3000
NODE_ENV=development
TTS_MODEL=tts_models/en/ljspeech/tacotron2-DDC
DEFAULT_VOICE=default
DEFAULT_LANGUAGE=en
```

### Optional: Install Coqui TTS

For actual speech generation (not required for demo):

```bash
pip install TTS
```

## 🌐 Deploy to Koyeb (FREE)

1. **Create Account**: Sign up at [koyeb.com](https://www.koyeb.com)

2. **Deploy Using CLI**:
```bash
# Install Koyeb CLI
npm install -g koyeb

# Login
koyeb login

# Deploy
koyeb app create coqui-tts-api
koyeb service deploy coqui-tts-api
```

3. **Or Deploy via YAML**:
```bash
koyeb service deploy --file koyeb.yaml
```

4. **Get Your URL**: 
Your API will be available at `https://coqui-tts-api-<random>.koyeb.app`

## 📦 RapidAPI Integration

### Step 1: List Your API on RapidAPI

1. Go to [RapidAPI Developer Portal](https://rapidapi.com/developer)
2. Click "Add New API"
3. Fill in API details using the documentation above
4. Set pricing tiers matching the character-based model
5. Submit for review

### Step 2: Configure RapidAPI Headers

The API automatically detects RapidAPI keys from headers:
- `X-RapidAPI-Key`: Used for tier detection and analytics
- `X-RapidAPI-Host`: Your API host on RapidAPI

### Step 3: Set Up Pricing on RapidAPI

In RapidAPI dashboard, configure:

**Freemium Model:**
- Free: 1,000 characters/month
- Basic: $10/month for 100,000 characters
- Pro: $50/month for 1,000,000 characters
- Ultra: $200/month for unlimited

## 🧪 Testing

### Test with cURL

```bash
# Get available voices
curl -X GET http://localhost:3000/voices

# Generate speech
curl -X POST http://localhost:3000/tts \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello world! This is amazing.",
    "voice_id": "female_en",
    "language": "en"
  }'

# Test with different API key tiers
curl -X POST http://localhost:3000/tts \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: pro_test_key" \
  -d '{
    "text": "Testing pro tier features",
    "voice_id": "male_en"
  }'
```

### Test with JavaScript

```javascript
const response = await fetch('http://localhost:3000/tts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-RapidAPI-Key': 'your_api_key'
  },
  body: JSON.stringify({
    text: 'Hello, this is a test!',
    voice_id: 'female_en',
    language: 'en'
  })
});

const data = await response.json();
console.log('Audio (base64):', data.audio);
console.log('Cost:', data.metadata.cost);
```

## 🎯 Use Cases

- **AI Agents**: Add voice to Claude, OpenClaw, or custom AI assistants
- **Accessibility**: Screen readers and accessibility tools
- **Education**: Language learning apps with pronunciation
- **Content Creation**: Audiobooks, podcasts, video narration
- **Customer Service**: IVR systems and chatbot voice responses
- **Gaming**: NPC dialogue and game narration

## 📊 Architecture Flow

```
User/AI Agent → Your API (Koyeb) → Coqui TTS Engine → Audio Response
                      ↓
              RapidAPI (Auth & Billing)
                      ↓
              Character Counter → Pricing Logic
```

## 🔒 Security

- Input validation prevents injection attacks
- Character limits protect against abuse
- API key authentication (via RapidAPI)
- Temporary files auto-cleaned after processing

## 🛠️ Troubleshooting

### Issue: "Coqui TTS not installed" warning
**Solution**: The API works without Coqui TTS (returns mock audio). For real TTS:
```bash
pip install TTS
```

### Issue: Port already in use
**Solution**: Change PORT in `.env` file or kill process on port 3000

### Issue: Deployment fails on Koyeb
**Solution**: Check logs in Koyeb dashboard, ensure all dependencies are in package.json

## 📈 Monitoring & Analytics

Track usage via:
- Console logs (character counts, costs)
- Request IDs for tracing
- RapidAPI analytics dashboard
- Koyeb monitoring tools

## 🤝 Support

For issues or questions:
- GitHub Issues: [your-repo-url]/issues
- Email: your-email@example.com
- Documentation: [your-docs-url]

## 📄 License

MIT License - feel free to use commercially!

## 🎉 Next Steps

1. ✅ Deploy to Koyeb (free hosting)
2. ✅ List on RapidAPI (start selling)
3. ✅ Add payment tiers based on character usage
4. ✅ Market to AI developers and businesses
5. ✅ Scale as usage grows!

---

**Made with ❤️ for the AI community**

Perfect for AI agents, applications, and voice-enabled products.
