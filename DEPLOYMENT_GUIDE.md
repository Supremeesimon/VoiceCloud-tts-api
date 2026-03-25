# 🚀 Deployment Guide - Coqui TTS API

Complete step-by-step guide to deploy your API and start selling on RapidAPI.

---

## 📋 Table of Contents

1. [Deploy to Koyeb (FREE)](#deploy-to-koyeb-free)
2. [List on RapidAPI](#list-on-rapidapi)
3. [Configure Pricing](#configure-pricing)
4. [Test Production Deployment](#test-production-deployment)
5. [Troubleshooting](#troubleshooting)

---

## 1. Deploy to Koyeb (FREE)

### Option A: Deploy via Web Dashboard (Easiest)

#### Step 1: Create Koyeb Account
1. Go to [https://www.koyeb.com](https://www.koyeb.com)
2. Click **Sign Up** (use GitHub for fastest setup)
3. Complete account creation

#### Step 2: Deploy Your API
1. Click **Create App** in Koyeb dashboard
2. Select **Deploy from Git**
3. Connect your GitHub repository
   - If not on GitHub yet: 
     ```bash
     git init
     git add .
     git commit -m "Initial commit - Coqui TTS API"
     git remote add origin <your-repo-url>
     git push -u origin main
     ```
4. Choose your repository
5. Koyeb auto-detects Node.js app
6. Configure:
   - **App Name**: `coqui-tts-api` (or custom name)
   - **Region**: `us-east-1` (closest to most users)
   - **Plan**: **FREE** ✅
   - **Port**: `3000`
7. Click **Deploy**

#### Step 3: Wait for Deployment
- Takes ~2-5 minutes
- Watch deployment logs in real-time
- Status changes from `Building` → `Running`

#### Step 4: Get Your Live URL
Once deployed, you'll see:
```
https://coqui-tts-api-<random>.koyeb.app
```

This is your production API endpoint!

---

### Option B: Deploy via CLI (Advanced)

```bash
# Install Koyeb CLI
npm install -g koyeb

# Login to Koyeb
koyeb login

# Create and deploy app
koyeb app create coqui-tts-api
koyeb service deploy coqui-tts-api --file koyeb.yaml

# Check status
koyeb app get coqui-tts-api
```

---

## 2. List on RapidAPI

### Step 1: Join RapidAPI Developer Program

1. Go to [https://rapidapi.com/developer](https://rapidapi.com/developer)
2. Click **Sign Up** (free)
3. Complete developer profile
4. Verify email address

### Step 2: Add Your API

1. Click **Add New API** in developer dashboard
2. Fill in basic info:
   - **API Name**: `Coqui TTS - Text to Speech`
   - **Category**: `Artificial Intelligence` or `Audio`
   - **Short Description**: `High-quality text-to-speech with character-based pricing`

### Step 3: Configure API Endpoints

For each endpoint, add:

#### GET /voices
- **Endpoint**: `/voices`
- **Method**: `GET`
- **Description**: `Get list of available voices`
- **Response Type**: `JSON`

#### POST /tts
- **Endpoint**: `/tts`
- **Method**: `POST`
- **Description**: `Convert text to speech (returns JSON with base64 audio)`
- **Request Body Type**: `JSON`
- **Required Parameters**:
  - `text` (string): Text to convert
  - `voice_id` (string, optional): Voice selection
  - `language` (string, optional): Language code

#### POST /tts/file
- **Endpoint**: `/tts/file`
- **Method**: `POST`
- **Description**: `Convert text to speech (returns MP3 file)`
- **Response Type**: `Binary/File`

#### GET /health
- **Endpoint**: `/health`
- **Method**: `GET`
- **Description**: `Health check endpoint`

#### GET /pricing
- **Endpoint**: `/pricing`
- **Method**: `GET`
- **Description**: `Get pricing information`

### Step 4: Set API Host

In RapidAPI dashboard:
- **API Host**: `https://coqui-tts-api-<random>.koyeb.app`
- **Base URL**: Leave empty (endpoints are relative)

### Step 5: Configure Authentication

RapidAPI handles authentication automatically via headers:
- `X-RapidAPI-Key`: User's API key
- `X-RapidAPI-Host`: Your API host

Your code already supports these headers! ✅

### Step 6: Upload Documentation

Use the `README.md` file as your API documentation. Include:
- Endpoint descriptions
- Request/response examples
- Pricing information
- Code samples

### Step 7: Submit for Review

1. Preview your API listing
2. Test all endpoints using RapidAPI's testing tool
3. Click **Submit for Review**
4. Review takes 24-48 hours
5. Once approved, your API goes live!

---

## 3. Configure Pricing

### Recommended Pricing Strategy

#### Freemium Model (Recommended for Launch)

| Plan | Monthly Price | Character Limit | Effective Rate |
|------|---------------|-----------------|----------------|
| **Free** | $0 | 1,000 chars | Free |
| **Basic** | $9.99 | 100,000 chars | $0.0001/char |
| **Pro** | $49.99 | 1,000,000 chars | $0.00005/char |
| **Ultra** | $199.99 | 5,000,000 chars | $0.00004/char |
| **Mega** | $499.99 | Unlimited | Custom |

### How to Set Up Pricing on RapidAPI

1. In RapidAPI dashboard, go to **Monetization**
2. Select **Freemium** model
3. Add pricing tiers:

**Free Tier:**
- Quota: 1,000 characters per month
- Overages: Blocked or upsell to paid

**Basic Tier ($9.99/month):**
- Quota: 100,000 characters
- Overage: $0.00015 per character

**Pro Tier ($49.99/month):**
- Quota: 1,000,000 characters
- Overage: $0.00008 per character

**Ultra Tier ($199.99/month):**
- Quota: 5,000,000 characters
- Overage: $0.00005 per character

4. Set **currency**: USD
5. Enable **auto-renewal**
6. Save and publish

### Alternative: Pay-As-You-Go

If you prefer no monthly subscriptions:

- **Free**: First 1,000 chars/month free
- **Paid**: $0.0001 per character thereafter
- Users pay only for what they use
- RapidAPI handles billing automatically

---

## 4. Test Production Deployment

### Test Your Live API

```bash
# Replace with your actual Koyeb URL
LIVE_URL="https://coqui-tts-api-<random>.koyeb.app"

# Test health
curl $LIVE_URL/health

# Get voices
curl $LIVE_URL/voices

# Generate speech
curl -X POST $LIVE_URL/tts \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello from production!",
    "voice_id": "female_en"
  }'
```

### Test with RapidAPI Headers

```bash
curl -X POST $LIVE_URL/tts \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: your_test_key" \
  -H "X-RapidAPI-Host: coqui-tts-api.rapidapi.com" \
  -d '{
    "text": "Testing with RapidAPI headers",
    "voice_id": "male_en"
  }'
```

### Update Test Script for Production

Edit `test-api.js`:
```javascript
const BASE_URL = 'https://coqui-tts-api-<random>.koyeb.app';
```

Then run:
```bash
npm test
```

---

## 5. Troubleshooting

### Issue: Deployment fails on Koyeb

**Symptoms**: Build error or app won't start

**Solutions**:
1. Check build logs in Koyeb dashboard
2. Ensure all dependencies in `package.json`
3. Verify `PORT` environment variable is set
4. Test locally first: `npm start`

### Issue: API returns 502 Bad Gateway

**Cause**: App crashed or not responding

**Solutions**:
1. Check Koyeb logs for errors
2. Verify server starts successfully
3. Ensure PORT matches Koyeb configuration
4. Check for startup errors in console

### Issue: Coqui TTS not working

**Symptoms**: Mock audio returned instead of real speech

**Solution**: Install Coqui TTS on Koyeb
```yaml
# Update koyeb.yaml
build:
  type: node
  command: |
    npm install
    pip install TTS
```

Note: May need paid Koyeb plan for Python packages

### Issue: RapidAPI review rejected

**Common reasons**:
- Incomplete documentation
- Non-working endpoints
- Missing response examples

**Solutions**:
1. Test all endpoints thoroughly
2. Add comprehensive documentation
3. Include multiple code examples
4. Provide clear error messages
5. Resubmit after fixes

### Issue: No API requests coming through

**Check**:
1. API is live on RapidAPI (approved)
2. Correct API host configured
3. Endpoints match RapidAPI configuration
4. CORS enabled (already done in your code)

---

## 📊 Monitoring & Analytics

### Koyeb Dashboard
- View request logs
- Monitor CPU/memory usage
- Track deployment history
- Set up alerts

### RapidAPI Dashboard
- Track API calls per day
- Monitor revenue
- See top consumers
- Analyze error rates
- Export analytics

### Recommended Metrics to Track
- Daily API requests
- Average characters per request
- Error rate by endpoint
- Most popular voices
- Revenue per tier
- Customer growth rate

---

## 💰 Maximizing Revenue

### Marketing Strategies

1. **Launch Promotion**
   - Post on Product Hunt
   - Share on Twitter/X with #AI #TTS hashtags
   - Join AI communities (Reddit, Discord)
   - Offer launch discount (first 100 users)

2. **Target AI Developers**
   - Market to Claude/OpenClaw users
   - Partner with AI agent builders
   - Create tutorials for integration
   - Offer free tier for hobbyists

3. **Content Marketing**
   - Write blog posts about TTS technology
   - Create YouTube tutorials
   - Make comparison videos (vs ElevenLabs, Amazon Polly)
   - Showcase use cases (audiobooks, games, accessibility)

4. **Pricing Optimization**
   - Start competitive, adjust based on usage
   - Offer annual plans (2 months free)
   - Create custom enterprise plans
   - Add volume discounts

---

## 🎯 Success Checklist

Before launching on RapidAPI:

- ✅ All endpoints tested and working
- ✅ README documentation complete
- ✅ Response examples added
- ✅ Error handling implemented
- ✅ Pricing tiers configured
- ✅ Koyeb deployment successful
- ✅ Health check passing
- ✅ Multi-language support verified
- ✅ Character counting accurate
- ✅ Cost calculation correct

---

## 📞 Support Resources

### Koyeb Resources
- Documentation: [docs.koyeb.com](https://docs.koyeb.com)
- Discord: [Koyeb Community](https://discord.gg/koyeb)
- Status: [status.koyeb.com](https://status.koyeb.com)

### RapidAPI Resources
- Developer Guide: [rapidapi.com/guides](https://rapidapi.com/guides)
- API Best Practices: [rapidapi.com/blog](https://rapidapi.com/blog)
- Support: [support.rapidapi.com](https://support.rapidapi.com)

### Your API Stack
- Runtime: Node.js + Express
- Hosting: Koyeb (Serverless)
- Marketplace: RapidAPI
- TTS Engine: Coqui TTS (optional)
- Pricing: Character-based

---

## 🎉 You're Ready!

Your Coqui TTS API is:
- ✅ Fully built and tested
- ✅ Ready for deployment
- ✅ Configured for RapidAPI
- ✅ Set up for monetization

**Next Steps**:
1. Deploy to Koyeb (5 min)
2. List on RapidAPI (30 min)
3. Wait for approval (24-48 hrs)
4. Start earning! 💰

Good luck with your API business! 🚀

---

**Questions?** Check the README.md or reach out to the community.
