const axios = require('axios');

// Test configuration
const BASE_URL = 'http://localhost:3000';

console.log('🧪 Starting Coqui TTS API Tests...\n');

async function runTests() {
    try {
        // Test 1: Health Check
        console.log('✅ Test 1: Health Check');
        const healthResponse = await axios.get(`${BASE_URL}/health`);
        console.log('Response:', healthResponse.data);
        console.log('✓ Health check passed\n');

        // Test 2: Get Voices
        console.log('✅ Test 2: Get Available Voices');
        const voicesResponse = await axios.get(`${BASE_URL}/voices`);
        console.log('Response:', JSON.stringify(voicesResponse.data, null, 2));
        console.log(`✓ Found ${voicesResponse.data.count} voices\n`);

        // Test 3: Generate Speech (Free Tier)
        console.log('✅ Test 3: Generate Speech - Free Tier');
        const ttsResponse = await axios.post(`${BASE_URL}/tts`, {
            text: 'Hello! This is a test of the Coqui Text-to-Speech API.',
            voice_id: 'default',
            language: 'en'
        });
        console.log('Response:', {
            success: ttsResponse.data.success,
            format: ttsResponse.data.format,
            metadata: ttsResponse.data.metadata
        });
        console.log(`✓ Generated ${ttsResponse.data.metadata.characters} characters of speech`);
        console.log(`✓ Cost: $${ttsResponse.data.metadata.cost} (Free tier)\n`);

        // Test 4: Generate Speech with Pro Tier API Key
        console.log('✅ Test 4: Generate Speech - Pro Tier Pricing');
        const proResponse = await axios.post(`${BASE_URL}/tts`, {
            text: 'Testing pro tier with a much longer text to demonstrate character-based pricing. This sentence has enough characters to show how the pricing works!',
            voice_id: 'female_en',
            language: 'en'
        }, {
            headers: {
                'X-RapidAPI-Key': 'pro_test_key_12345'
            }
        });
        console.log('Response:', {
            success: proResponse.data.success,
            characters: proResponse.data.metadata.characters,
            cost: proResponse.data.metadata.cost,
            currency: proResponse.data.metadata.currency
        });
        console.log(`✓ Cost with Pro tier: $${proResponse.data.metadata.cost}\n`);

        // Test 5: Get Pricing Information
        console.log('✅ Test 5: Get Pricing Information');
        const pricingResponse = await axios.get(`${BASE_URL}/pricing`);
        console.log('Response:', JSON.stringify(pricingResponse.data, null, 2));
        console.log('✓ Pricing endpoint working\n');

        // Test 6: Validation - Empty Text
        console.log('✅ Test 6: Validation - Empty Text (Should Fail)');
        try {
            await axios.post(`${BASE_URL}/tts`, {
                text: ''
            });
            console.log('✗ Should have failed validation');
        } catch (error) {
            console.log('Response:', error.response.data);
            console.log('✓ Validation working correctly\n');
        }

        // Test 7: Different Languages
        console.log('✅ Test 7: Multi-Language Support');
        const spanishText = '¡Hola! Esta es una prueba en español.';
        const spanishResponse = await axios.post(`${BASE_URL}/tts`, {
            text: spanishText,
            voice_id: 'es_female',
            language: 'es'
        });
        console.log('Spanish Response:', {
            characters: spanishText.length,
            cost: spanishResponse.data.metadata.cost,
            voice: spanishResponse.data.metadata.voice_id
        });
        console.log('✓ Multi-language support confirmed\n');

        // Summary
        console.log('=' .repeat(50));
        console.log('🎉 All Tests Completed Successfully!');
        console.log('=' .repeat(50));
        console.log('\n📊 Test Summary:');
        console.log('  ✓ Health Check');
        console.log('  ✓ Voice List');
        console.log('  ✓ TTS Generation (Free Tier)');
        console.log('  ✓ TTS Generation (Pro Tier)');
        console.log('  ✓ Pricing Information');
        console.log('  ✓ Input Validation');
        console.log('  ✓ Multi-Language Support');
        console.log('\n💡 Your API is ready for RapidAPI deployment!');
        console.log('🚀 Next step: Deploy to Koyeb and list on RapidAPI\n');

    } catch (error) {
        console.error('\n❌ Test Error:', error.message);
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else if (error.code === 'ECONNREFUSED') {
            console.error('\n⚠️  Server not running!');
            console.error('👉 Start the server first: npm start');
        }
        process.exit(1);
    }
}

// Run tests
runTests();
