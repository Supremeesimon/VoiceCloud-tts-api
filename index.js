require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

// Import Coqui TTS service
const { generateSpeech, getAvailableVoices } = require('./services/ttsService');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Temporary directory for audio files
const TEMP_DIR = path.join(__dirname, 'temp');
if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR);
}

// Pricing tiers (character-based)
const PRICING_TIERS = {
    free: { limit: 1000, pricePerChar: 0 },
    basic: { limit: 10000, pricePerChar: 0.0001 }, // $0.0001 per character
    pro: { limit: 100000, pricePerChar: 0.00008 }, // $0.00008 per character
    enterprise: { limit: -1, pricePerChar: 0.00005 } // Unlimited, $0.00005 per character
};

/**
 * GET /voices
 * Returns list of available voices
 */
app.get('/voices', (req, res) => {
    try {
        const voices = getAvailableVoices();
        res.json({
            success: true,
            count: voices.length,
            voices: voices
        });
    } catch (error) {
        console.error('Error fetching voices:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch available voices'
        });
    }
});

/**
 * POST /tts
 * Converts text to speech using Coqui TTS
 */
app.post('/tts', async (req, res) => {
    try {
        const { text, voice_id = 'default', language = 'en' } = req.body;

        // Validation
        if (!text || typeof text !== 'string') {
            return res.status(400).json({
                success: false,
                error: 'Text is required and must be a string'
            });
        }

        if (text.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Text cannot be empty'
            });
        }

        // Check character limit based on API key tier
        const apiKey = req.headers['x-rapidapi-key'] || req.headers['x-api-key'];
        const tier = determineTier(apiKey);
        const charCount = text.length;

        if (tier.limit > 0 && charCount > tier.limit) {
            return res.status(400).json({
                success: false,
                error: `Text exceeds character limit for your plan (${tier.limit} characters)`
            });
        }

        // Calculate cost
        const cost = charCount * tier.pricePerChar;

        console.log(`Processing TTS request: ${charCount} characters, voice: ${voice_id}, language: ${language}`);

        // Generate speech
        const audioPath = await generateSpeech(text, voice_id, language);
        
        if (!audioPath) {
            return res.status(500).json({
                success: false,
                error: 'Failed to generate speech'
            });
        }

        // Read the generated audio file
        const audioBuffer = fs.readFileSync(audioPath);
        const audioBase64 = audioBuffer.toString('base64');

        // Clean up temp file
        fs.unlinkSync(audioPath);

        // Return response
        res.json({
            success: true,
            audio: audioBase64,
            format: 'mp3',
            metadata: {
                characters: charCount,
                voice_id: voice_id,
                language: language,
                cost: cost.toFixed(6),
                currency: 'USD',
                request_id: uuidv4()
            }
        });

    } catch (error) {
        console.error('TTS Error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error during text-to-speech conversion',
            details: error.message
        });
    }
});

/**
 * POST /tts/file
 * Returns audio file directly (for download)
 */
app.post('/tts/file', async (req, res) => {
    try {
        const { text, voice_id = 'default', language = 'en' } = req.body;

        if (!text || typeof text !== 'string') {
            return res.status(400).json({
                success: false,
                error: 'Text is required and must be a string'
            });
        }

        const apiKey = req.headers['x-rapidapi-key'] || req.headers['x-api-key'];
        const tier = determineTier(apiKey);
        
        if (tier.limit > 0 && text.length > tier.limit) {
            return res.status(400).json({
                success: false,
                error: `Text exceeds character limit for your plan (${tier.limit} characters)`
            });
        }

        const audioPath = await generateSpeech(text, voice_id, language);
        
        if (!audioPath) {
            return res.status(500).json({
                success: false,
                error: 'Failed to generate speech'
            });
        }

        // Send file directly
        res.download(audioPath, `speech-${Date.now()}.mp3`, (err) => {
            if (err) {
                console.error('Error sending file:', err);
            }
            // Clean up after sending
            try {
                fs.unlinkSync(audioPath);
            } catch (cleanupErr) {
                console.error('Error cleaning up temp file:', cleanupErr);
            }
        });

    } catch (error) {
        console.error('TTS File Error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'Coqui TTS API'
    });
});

/**
 * GET /pricing
 * Returns pricing information
 */
app.get('/pricing', (req, res) => {
    res.json({
        success: true,
        pricing: {
            model: 'character-based',
            tiers: {
                free: {
                    limit: '1,000 characters per request',
                    price: 'Free',
                    pricePerCharacter: '$0.00'
                },
                basic: {
                    limit: '10,000 characters per request',
                    price: '$0.0001 per character',
                    example: '$1.00 for 10,000 characters'
                },
                pro: {
                    limit: '100,000 characters per request',
                    price: '$0.00008 per character',
                    example: '$8.00 for 100,000 characters'
                },
                enterprise: {
                    limit: 'Unlimited',
                    price: '$0.00005 per character',
                    example: '$5.00 for 100,000 characters'
                }
            }
        }
    });
});

// Helper function to determine tier from API key
function determineTier(apiKey) {
    if (!apiKey) return PRICING_TIERS.free;
    
    // In production, you would check against your database
    // For now, simple simulation based on key prefix
    if (apiKey.startsWith('enterprise_')) return PRICING_TIERS.enterprise;
    if (apiKey.startsWith('pro_')) return PRICING_TIERS.pro;
    if (apiKey.startsWith('basic_')) return PRICING_TIERS.basic;
    
    return PRICING_TIERS.free;
}

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found',
        available_endpoints: [
            'GET /voices',
            'POST /tts',
            'POST /tts/file',
            'GET /health',
            'GET /pricing'
        ]
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Coqui TTS API running on port ${PORT}`);
    console.log(`📝 Endpoints:`);
    console.log(`   GET  /voices - List available voices`);
    console.log(`   POST /tts - Convert text to speech (returns JSON)`);
    console.log(`   POST /tts/file - Convert text to speech (returns file)`);
    console.log(`   GET  /health - Health check`);
    console.log(`   GET  /pricing - Pricing information`);
    console.log(`\n💰 Character-based pricing enabled`);
    console.log(`🌐 Ready for RapidAPI deployment`);
});

module.exports = app;
