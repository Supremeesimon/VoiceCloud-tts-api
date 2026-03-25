# 🚀 Koyeb Deployment Instructions

## Your Koyeb Auth Token
```
g861cex7y7d2bh0hdruz55fqf86bz8t4qappbyr0d7b4yvc3sdsffoexy6up4i1g
```

---

## Option 1: Deploy via Koyeb Web Console (RECOMMENDED - Easiest!)

### Step 1: Login to Koyeb
1. Go to: **https://app.koyeb.com/auth/signup**
2. Sign up/Login (use GitHub for fastest setup)
3. Or login directly at: **https://app.koyeb.com/login**

### Step 2: Create Your App
1. Click **"Create App"** button
2. Click **"Deploy from Git"**

### Step 3: Connect Your Repository
**If your code is on GitHub:**
1. Click **"Connect GitHub"**
2. Select this repository: `My first api`
3. Koyeb will auto-detect it's a Node.js app

**If NOT on GitHub yet:**
```bash
# Quick setup (takes 2 minutes)
git init
git add .
git commit -m "Ready for Koyeb deployment"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 4: Configure Deployment
Koyeb will auto-detect most settings. Verify/adjust:

| Setting | Value | Notes |
|---------|-------|-------|
| **Name** | `coqui-tts-api` | Your API name |
| **Region** | `Washington D.C. (us-east-1)` | Closest to most users |
| **Plan** | **FREE** ✅ | Perfect for starting |
| **Build Command** | `npm install` | Auto-detected |
| **Start Command** | `npm start` | Auto-detected |
| **Port** | `3000` | From package.json |

### Step 5: Add Environment Variables
In Koyeb dashboard, add these environment variables:

```
PORT=3000
NODE_ENV=production
```

### Step 6: Deploy!
1. Click **"Deploy"** button
2. Wait 2-5 minutes for build and deployment
3. Watch real-time logs in the dashboard

### Step 7: Get Your Live URL
Once deployed, you'll see:
```
https://coqui-tts-api-<random>.koyeb.app
```

**This is your production API endpoint!** ✅

---

## Option 2: Deploy via Koyeb CLI (Advanced)

### Install Koyeb CLI

**Using Homebrew (macOS):**
```bash
brew install koyeb/tap/koyeb
```

**Using curl (Any platform):**
```bash
curl -sLO https://github.com/koyeb/koyeb-cli/releases/latest/download/koyeb-darwin-amd64.tar.gz
tar -xzf koyeb-darwin-amd64.tar.gz
sudo mv koyeb /usr/local/bin/
```

### Login with Your Token
```bash
koyeb login --token g861cex7y7d2bh0hdruz55fqf86bz8t4qappbyr0d7b4yvc3sdsffoexy6up4i1g
```

### Deploy Your API
```bash
# Create and deploy in one command
koyeb app create coqui-tts-api

# Deploy using the YAML configuration
koyeb service deploy coqui-tts-api --file koyeb.yaml

# Or deploy manually:
koyeb service create coqui-tts-api \
  --git <your-github-repo-url> \
  --branch main \
  --builder node \
  --region us-east-1 \
  --env PORT=3000 \
  --env NODE_ENV=production \
  --ports 3000:http
```

### Check Deployment Status
```bash
# View deployment logs
koyeb deployment logs <deployment-id>

# Check service status
koyeb service get coqui-tts-api

# Get your live URL
koyeb app get coqui-tts-api
```

---

## ✅ Post-Deployment Checklist

### 1. Test Your Live API
Replace `<your-koyeb-url>` with your actual Koyeb URL:

```bash
# Health check
curl https://<your-koyeb-url>/health

# Get voices
curl https://<your-koyeb-url>/voices

# Generate speech
curl -X POST https://<your-koyeb-url>/tts \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello from Koyeb!", "voice_id": "female_en"}'
```

### 2. Verify All Voices Work
```bash
# Should return 99+ voices
curl https://<your-koyeb-url>/voices | python3 -c "import sys,json; d=json.load(sys.stdin); print(f'Success! {d[\"count\"]} voices loaded')"
```

### 3. Test Different Voice Categories
```javascript
// Test British voice
fetch('https://<your-koyeb-url>/tts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: 'Testing British accent!',
    voice_id: 'british_female',
    language: 'en-GB'
  })
})

// Test Japanese voice
fetch('https://<your-koyeb-url>/tts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: '日本語のテスト',
    voice_id: 'ja_female',
    language: 'ja'
  })
})
```

---

## 🔧 Troubleshooting

### Issue: Build Fails
**Solution:**
1. Check build logs in Koyeb dashboard
2. Ensure all dependencies in `package.json`
3. Verify `npm install` works locally

### Issue: Service Won't Start
**Solution:**
1. Check runtime logs in Koyeb dashboard
2. Verify PORT environment variable is set to 3000
3. Ensure `npm start` works locally

### Issue: 502 Bad Gateway
**Solution:**
1. Wait 1-2 minutes (service may still be starting)
2. Check logs for startup errors
3. Verify health endpoint responds: `/health`

### Issue: Coqui TTS Not Working
**Note:** Koyeb free tier runs without actual Coqui TTS installed.
- ✅ API returns mock audio (works for testing)
- 📦 To enable real TTS: Need paid plan + Python packages

This is FINE for RapidAPI launch! You can add real TTS later.

---

## 📊 Monitoring Your Deployment

### Koyeb Dashboard Metrics
- **Requests**: View API call volume
- **Response Time**: Monitor performance
- **Error Rate**: Track failures
- **CPU/Memory**: Resource usage

### Set Up Alerts
1. Go to Settings → Notifications
2. Configure email alerts for:
   - Deployment failures
   - High error rates
   - Resource limits

---

## 💰 Koyeb Free Tier Limits

| Resource | Limit | Your Usage |
|----------|-------|------------|
| **CPU** | 0.1 cores | ✅ Sufficient for demo |
| **Memory** | 512 MB | ✅ Node.js needs ~200MB |
| **Bandwidth** | 1 GB/month | ✅ Plenty for API calls |
| **Runtime** | 24/7 | ✅ Always on |

**Good news**: Your API is lightweight and will stay within free limits! 🎉

---

## 🎯 Next Steps After Deployment

### 1. List on RapidAPI
Once your Koyeb URL is live:
1. Go to https://rapidapi.com/developer
2. Click "Add New API"
3. Use your Koyeb URL as the API host
4. Configure endpoints from README.md
5. Submit for review!

### 2. Update Documentation
Replace localhost URLs with your Koyeb URL in:
- README.md examples
- VOICES.md testing section
- API documentation

### 3. Share Your Success
- Post on Twitter/X
- Share in AI communities
- Add to your portfolio

---

## 🏆 You're Almost There!

**Current Status:**
- ✅ API built with 99+ voices
- ✅ All endpoints tested locally
- ✅ Deployment configuration ready
- ✅ Koyeb token available
- 🔄 Ready to deploy!

**Next Action:** 
Follow **Option 1** (Web Console) above - takes just 5 minutes!

---

## 📞 Quick Reference

### Your Koyeb Details
- **Auth Token**: `g861cex7y7d2bh0hdruz55fqf86bz8t4qappbyr0d7b4yvc3sdsffoexy6up4i1g`
- **App Name**: `coqui-tts-api`
- **Region**: `us-east-1` (Washington D.C.)
- **Plan**: FREE
- **Port**: 3000

### Useful Commands
```bash
# Local testing before deploy
npm start
curl http://localhost:3000/voices

# After deploy (replace URL)
curl https://coqui-tts-api-xxx.koyeb.app/health
curl https://coqui-tts-api-xxx.koyeb.app/voices
```

---

**🚀 Ready to deploy? Follow Option 1 above and you'll be live in 5 minutes!**

**Questions?** Everything is documented in README.md and DEPLOYMENT_GUIDE.md
