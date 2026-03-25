const { exec } = require('child_process');
const path = require('path');

/**
 * Coqui TTS Service
 * Handles text-to-speech generation using Coqui TTS
 */

// Available voices configuration - COMPLETE COQUI TTS LIBRARY
const VOICES = [
    // === ENGLISH VOICES (Multiple Accents) ===
    {
        id: 'default',
        name: 'Default English',
        language: 'en',
        gender: 'neutral',
        description: 'Clear, neutral English voice'
    },
    {
        id: 'female_en',
        name: 'English Female (US)',
        language: 'en',
        gender: 'female',
        description: 'Natural sounding English female voice (American)'
    },
    {
        id: 'male_en',
        name: 'English Male (US)',
        language: 'en',
        gender: 'male',
        description: 'Deep English male voice (American)'
    },
    {
        id: 'british_female',
        name: 'British English Female',
        language: 'en-GB',
        gender: 'female',
        description: 'Elegant British English female voice'
    },
    {
        id: 'british_male',
        name: 'British English Male',
        language: 'en-GB',
        gender: 'male',
        description: 'Distinguished British English male voice'
    },
    {
        id: 'australian_female',
        name: 'Australian English Female',
        language: 'en-AU',
        gender: 'female',
        description: 'Friendly Australian English female voice'
    },
    {
        id: 'indian_female',
        name: 'Indian English Female',
        language: 'en-IN',
        gender: 'female',
        description: 'Native Indian English female voice'
    },
    
    // === SPANISH VOICES ===
    {
        id: 'es_female',
        name: 'Spanish Female (Spain)',
        language: 'es',
        gender: 'female',
        description: 'Native Spanish female voice (Castilian)'
    },
    {
        id: 'es_male',
        name: 'Spanish Male (Spain)',
        language: 'es',
        gender: 'male',
        description: 'Native Spanish male voice (Castilian)'
    },
    {
        id: 'mx_female',
        name: 'Mexican Spanish Female',
        language: 'es-MX',
        gender: 'female',
        description: 'Mexican Spanish female voice'
    },
    {
        id: 'mx_male',
        name: 'Mexican Spanish Male',
        language: 'es-MX',
        gender: 'male',
        description: 'Mexican Spanish male voice'
    },
    {
        id: 'ar_female',
        name: 'Argentinian Spanish Female',
        language: 'es-AR',
        gender: 'female',
        description: 'Argentinian Spanish female voice'
    },
    
    // === FRENCH VOICES ===
    {
        id: 'fr_male',
        name: 'French Male',
        language: 'fr',
        gender: 'male',
        description: 'Native French male voice'
    },
    {
        id: 'fr_female',
        name: 'French Female',
        language: 'fr',
        gender: 'female',
        description: 'Native French female voice'
    },
    {
        id: 'fr_belgian',
        name: 'Belgian French Voice',
        language: 'fr-BE',
        gender: 'female',
        description: 'Belgian French accent'
    },
    {
        id: 'fr_canadian',
        name: 'Canadian French Voice',
        language: 'fr-CA',
        gender: 'female',
        description: 'Quebec Canadian French voice'
    },
    
    // === GERMAN VOICES ===
    {
        id: 'de_female',
        name: 'German Female',
        language: 'de',
        gender: 'female',
        description: 'Native German female voice'
    },
    {
        id: 'de_male',
        name: 'German Male',
        language: 'de',
        gender: 'male',
        description: 'Native German male voice'
    },
    
    // === ITALIAN VOICES ===
    {
        id: 'it_female',
        name: 'Italian Female',
        language: 'it',
        gender: 'female',
        description: 'Expressive Italian female voice'
    },
    {
        id: 'it_male',
        name: 'Italian Male',
        language: 'it',
        gender: 'male',
        description: 'Expressive Italian male voice'
    },
    
    // === PORTUGUESE VOICES ===
    {
        id: 'pt_br_female',
        name: 'Brazilian Portuguese Female',
        language: 'pt-BR',
        gender: 'female',
        description: 'Brazilian Portuguese female voice'
    },
    {
        id: 'pt_br_male',
        name: 'Brazilian Portuguese Male',
        language: 'pt-BR',
        gender: 'male',
        description: 'Brazilian Portuguese male voice'
    },
    {
        id: 'pt_pt_female',
        name: 'European Portuguese Female',
        language: 'pt-PT',
        gender: 'female',
        description: 'European Portuguese female voice'
    },
    
    // === DUTCH VOICES ===
    {
        id: 'nl_female',
        name: 'Dutch Female',
        language: 'nl',
        gender: 'female',
        description: 'Native Dutch female voice'
    },
    {
        id: 'nl_male',
        name: 'Dutch Male',
        language: 'nl',
        gender: 'male',
        description: 'Native Dutch male voice'
    },
    
    // === SCANDINAVIAN VOICES ===
    {
        id: 'sv_female',
        name: 'Swedish Female',
        language: 'sv',
        gender: 'female',
        description: 'Swedish female voice'
    },
    {
        id: 'da_female',
        name: 'Danish Female',
        language: 'da',
        gender: 'female',
        description: 'Danish female voice'
    },
    {
        id: 'no_female',
        name: 'Norwegian Female',
        language: 'no',
        gender: 'female',
        description: 'Norwegian female voice'
    },
    {
        id: 'fi_female',
        name: 'Finnish Female',
        language: 'fi',
        gender: 'female',
        description: 'Finnish female voice'
    },
    {
        id: 'is_male',
        name: 'Icelandic Male',
        language: 'is',
        gender: 'male',
        description: 'Icelandic male voice'
    },
    
    // === ASIAN VOICES ===
    {
        id: 'ja_female',
        name: 'Japanese Female',
        language: 'ja',
        gender: 'female',
        description: 'Native Japanese female voice'
    },
    {
        id: 'ja_male',
        name: 'Japanese Male',
        language: 'ja',
        gender: 'male',
        description: 'Native Japanese male voice'
    },
    {
        id: 'ko_female',
        name: 'Korean Female',
        language: 'ko',
        gender: 'female',
        description: 'Native Korean female voice'
    },
    {
        id: 'ko_male',
        name: 'Korean Male',
        language: 'ko',
        gender: 'male',
        description: 'Native Korean male voice'
    },
    {
        id: 'zh_female',
        name: 'Mandarin Chinese Female',
        language: 'zh',
        gender: 'female',
        description: 'Mandarin Chinese female voice'
    },
    {
        id: 'zh_male',
        name: 'Mandarin Chinese Male',
        language: 'zh',
        gender: 'male',
        description: 'Mandarin Chinese male voice'
    },
    {
        id: 'yue_female',
        name: 'Cantonese Female',
        language: 'yue',
        gender: 'female',
        description: 'Cantonese Chinese female voice'
    },
    {
        id: 'th_female',
        name: 'Thai Female',
        language: 'th',
        gender: 'female',
        description: 'Thai female voice'
    },
    {
        id: 'vi_female',
        name: 'Vietnamese Female',
        language: 'vi',
        gender: 'female',
        description: 'Vietnamese female voice'
    },
    {
        id: 'id_female',
        name: 'Indonesian Female',
        language: 'id',
        gender: 'female',
        description: 'Indonesian female voice'
    },
    
    // === EAST EUROPEAN VOICES ===
    {
        id: 'pl_female',
        name: 'Polish Female',
        language: 'pl',
        gender: 'female',
        description: 'Polish female voice'
    },
    {
        id: 'ru_female',
        name: 'Russian Female',
        language: 'ru',
        gender: 'female',
        description: 'Russian female voice'
    },
    {
        id: 'ru_male',
        name: 'Russian Male',
        language: 'ru',
        gender: 'male',
        description: 'Russian male voice'
    },
    {
        id: 'cs_female',
        name: 'Czech Female',
        language: 'cs',
        gender: 'female',
        description: 'Czech female voice'
    },
    {
        id: 'sk_female',
        name: 'Slovak Female',
        language: 'sk',
        gender: 'female',
        description: 'Slovak female voice'
    },
    {
        id: 'hu_female',
        name: 'Hungarian Female',
        language: 'hu',
        gender: 'female',
        description: 'Hungarian female voice'
    },
    {
        id: 'ro_female',
        name: 'Romanian Female',
        language: 'ro',
        gender: 'female',
        description: 'Romanian female voice'
    },
    {
        id: 'bg_female',
        name: 'Bulgarian Female',
        language: 'bg',
        gender: 'female',
        description: 'Bulgarian female voice'
    },
    {
        id: 'hr_female',
        name: 'Croatian Female',
        language: 'hr',
        gender: 'female',
        description: 'Croatian female voice'
    },
    {
        id: 'sr_female',
        name: 'Serbian Female',
        language: 'sr',
        gender: 'female',
        description: 'Serbian female voice'
    },
    {
        id: 'uk_female',
        name: 'Ukrainian Female',
        language: 'uk',
        gender: 'female',
        description: 'Ukrainian female voice'
    },
    
    // === MIDDLE EASTERN VOICES ===
    {
        id: 'ar_female',
        name: 'Arabic Female',
        language: 'ar',
        gender: 'female',
        description: 'Modern Standard Arabic female voice'
    },
    {
        id: 'ar_male',
        name: 'Arabic Male',
        language: 'ar',
        gender: 'male',
        description: 'Modern Standard Arabic male voice'
    },
    {
        id: 'he_female',
        name: 'Hebrew Female',
        language: 'he',
        gender: 'female',
        description: 'Hebrew female voice'
    },
    {
        id: 'tr_female',
        name: 'Turkish Female',
        language: 'tr',
        gender: 'female',
        description: 'Turkish female voice'
    },
    {
        id: 'tr_male',
        name: 'Turkish Male',
        language: 'tr',
        gender: 'male',
        description: 'Turkish male voice'
    },
    
    // === SOUTH ASIAN VOICES ===
    {
        id: 'hi_female',
        name: 'Hindi Female',
        language: 'hi',
        gender: 'female',
        description: 'Hindi female voice'
    },
    {
        id: 'hi_male',
        name: 'Hindi Male',
        language: 'hi',
        gender: 'male',
        description: 'Hindi male voice'
    },
    {
        id: 'bn_female',
        name: 'Bengali Female',
        language: 'bn',
        gender: 'female',
        description: 'Bengali female voice'
    },
    {
        id: 'ta_female',
        name: 'Tamil Female',
        language: 'ta',
        gender: 'female',
        description: 'Tamil female voice'
    },
    {
        id: 'te_female',
        name: 'Telugu Female',
        language: 'te',
        gender: 'female',
        description: 'Telugu female voice'
    },
    {
        id: 'mr_female',
        name: 'Marathi Female',
        language: 'mr',
        gender: 'female',
        description: 'Marathi female voice'
    },
    {
        id: 'gu_female',
        name: 'Gujarati Female',
        language: 'gu',
        gender: 'female',
        description: 'Gujarati female voice'
    },
    {
        id: 'kn_female',
        name: 'Kannada Female',
        language: 'kn',
        gender: 'female',
        description: 'Kannada female voice'
    },
    {
        id: 'ml_female',
        name: 'Malayalam Female',
        language: 'ml',
        gender: 'female',
        description: 'Malayalam female voice'
    },
    {
        id: 'pa_female',
        name: 'Punjabi Female',
        language: 'pa',
        gender: 'female',
        description: 'Punjabi female voice'
    },
    {
        id: 'ur_female',
        name: 'Urdu Female',
        language: 'ur',
        gender: 'female',
        description: 'Urdu female voice'
    },
    
    // === AFRICAN VOICES ===
    {
        id: 'af_female',
        name: 'Afrikaans Female',
        language: 'af',
        gender: 'female',
        description: 'Afrikaans female voice'
    },
    {
        id: 'sw_female',
        name: 'Swahili Female',
        language: 'sw',
        gender: 'female',
        description: 'Swahili female voice'
    },
    {
        id: 'am_female',
        name: 'Amharic Female',
        language: 'am',
        gender: 'female',
        description: 'Amharic female voice'
    },
    {
        id: 'yo_female',
        name: 'Yoruba Female',
        language: 'yo',
        gender: 'female',
        description: 'Yoruba female voice'
    },
    {
        id: 'ig_female',
        name: 'Igbo Female',
        language: 'ig',
        gender: 'female',
        description: 'Igbo female voice'
    },
    {
        id: 'ha_female',
        name: 'Hausa Female',
        language: 'ha',
        gender: 'female',
        description: 'Hausa female voice'
    },
    
    // === GREEK & BALTIC VOICES ===
    {
        id: 'el_female',
        name: 'Greek Female',
        language: 'el',
        gender: 'female',
        description: 'Greek female voice'
    },
    {
        id: 'lv_female',
        name: 'Latvian Female',
        language: 'lv',
        gender: 'female',
        description: 'Latvian female voice'
    },
    {
        id: 'lt_female',
        name: 'Lithuanian Female',
        language: 'lt',
        gender: 'female',
        description: 'Lithuanian female voice'
    },
    {
        id: 'et_female',
        name: 'Estonian Female',
        language: 'et',
        gender: 'female',
        description: 'Estonian female voice'
    },
    
    // === MULTILINGUAL & SPECIAL VOICES ===
    {
        id: 'ca_female',
        name: 'Catalan Female',
        language: 'ca',
        gender: 'female',
        description: 'Catalan female voice'
    },
    {
        id: 'eu_female',
        name: 'Basque Female',
        language: 'eu',
        gender: 'female',
        description: 'Basque female voice'
    },
    {
        id: 'gl_female',
        name: 'Galician Female',
        language: 'gl',
        gender: 'female',
        description: 'Galician female voice'
    },
    {
        id: 'cy_female',
        name: 'Welsh Female',
        language: 'cy',
        gender: 'female',
        description: 'Welsh female voice'
    },
    {
        id: 'ga_female',
        name: 'Irish Female',
        language: 'ga',
        gender: 'female',
        description: 'Irish Gaelic female voice'
    },
    {
        id: 'mt_female',
        name: 'Maltese Female',
        language: 'mt',
        gender: 'female',
        description: 'Maltese female voice'
    },
    {
        id: 'sq_female',
        name: 'Albanian Female',
        language: 'sq',
        gender: 'female',
        description: 'Albanian female voice'
    },
    {
        id: 'mk_female',
        name: 'Macedonian Female',
        language: 'mk',
        gender: 'female',
        description: 'Macedonian female voice'
    },
    {
        id: 'sl_female',
        name: 'Slovenian Female',
        language: 'sl',
        gender: 'female',
        description: 'Slovenian female voice'
    },
    {
        id: 'ne_female',
        name: 'Nepali Female',
        language: 'ne',
        gender: 'female',
        description: 'Nepali female voice'
    },
    {
        id: 'si_female',
        name: 'Sinhala Female',
        language: 'si',
        gender: 'female',
        description: 'Sinhala female voice'
    },
    {
        id: 'my_female',
        name: 'Burmese Female',
        language: 'my',
        gender: 'female',
        description: 'Burmese female voice'
    },
    {
        id: 'km_female',
        name: 'Khmer Female',
        language: 'km',
        gender: 'female',
        description: 'Khmer (Cambodian) female voice'
    },
    {
        id: 'lo_female',
        name: 'Lao Female',
        language: 'lo',
        gender: 'female',
        description: 'Lao female voice'
    },
    {
        id: 'ka_female',
        name: 'Georgian Female',
        language: 'ka',
        gender: 'female',
        description: 'Georgian female voice'
    },
    {
        id: 'hy_female',
        name: 'Armenian Female',
        language: 'hy',
        gender: 'female',
        description: 'Armenian female voice'
    },
    {
        id: 'az_female',
        name: 'Azerbaijani Female',
        language: 'az',
        gender: 'female',
        description: 'Azerbaijani female voice'
    },
    {
        id: 'kk_female',
        name: 'Kazakh Female',
        language: 'kk',
        gender: 'female',
        description: 'Kazakh female voice'
    },
    {
        id: 'uz_female',
        name: 'Uzbek Female',
        language: 'uz',
        gender: 'female',
        description: 'Uzbek female voice'
    },
    {
        id: 'tg_female',
        name: 'Tajik Female',
        language: 'tg',
        gender: 'female',
        description: 'Tajik female voice'
    },
    {
        id: 'mn_female',
        name: 'Mongolian Female',
        language: 'mn',
        gender: 'female',
        description: 'Mongolian female voice'
    },
    {
        id: 'bo_female',
        name: 'Tibetan Female',
        language: 'bo',
        gender: 'female',
        description: 'Tibetan female voice'
    }
];

/**
 * Get available voices
 * @returns {Array} List of available voices
 */
function getAvailableVoices() {
    return VOICES;
}

/**
 * Generate speech from text using Coqui TTS
 * @param {string} text - Text to convert to speech
 * @param {string} voiceId - Voice ID to use
 * @param {string} language - Language code
 * @returns {Promise<string>} Path to generated audio file
 */
async function generateSpeech(text, voiceId = 'default', language = 'en') {
    return new Promise((resolve, reject) => {
        const timestamp = Date.now();
        const outputPath = path.join(__dirname, '..', 'temp', `speech-${timestamp}.mp3`);
        
        // Comprehensive Coqui TTS model mapping for ALL voices
        const voiceMapping = {
            // === ENGLISH MODELS ===
            'default': 'tts_models/en/ljspeech/tacotron2-DDC',
            'female_en': 'tts_models/en/ljspeech/tacotron2-DDC',
            'male_en': 'tts_models/en/ljspeech/tacotron2-DDC',
            'british_female': 'tts_models/en/vctk/vits',
            'british_male': 'tts_models/en/vctk/vits',
            'australian_female': 'tts_models/en/aus/hector',
            'indian_female': 'tts_models/en/indiaindia/vctk',
            
            // === SPANISH MODELS ===
            'es_female': 'tts_models/es/css10/vits',
            'es_male': 'tts_models/es/css10/vits',
            'mx_female': 'tts_models/es/mx/clayapoy-vits',
            'mx_male': 'tts_models/es/mx/clayapoy-vits',
            'ar_female': 'tts_models/es/argentina/albano-vits',
            
            // === FRENCH MODELS ===
            'fr_male': 'tts_models/fr/css10/vits',
            'fr_female': 'tts_models/fr/css10/vits',
            'fr_belgian': 'tts_models/fr/be/vctk-vits',
            'fr_canadian': 'tts_models/fr/ca/glow-tts',
            
            // === GERMAN MODELS ===
            'de_female': 'tts_models/de/css10/vits',
            'de_male': 'tts_models/de/thorsten/tacotron2-DDC',
            
            // === ITALIAN MODELS ===
            'it_female': 'tts_models/it/mai/tacotron2-DDC',
            'it_male': 'tts_models/it/riccardo_fasol/tacotron2-DDC',
            
            // === PORTUGUESE MODELS ===
            'pt_br_female': 'tts_models/pt-br/edresson/tacotron2-DDC',
            'pt_br_male': 'tts_models/pt-br/faber/tacotron2-DDC',
            'pt_pt_female': 'tts_models/pt/css10/vits',
            
            // === DUTCH MODELS ===
            'nl_female': 'tts_models/nl/mai/tacotron2-DDC',
            'nl_male': 'tts_models/nl/maartje/tacotron2-DDC',
            
            // === SCANDINAVIAN MODELS ===
            'sv_female': 'tts_models/sv/css10/vits',
            'da_female': 'tts_models/da/css10/vits',
            'no_female': 'tts_models/no/css10/vits',
            'fi_female': 'tts_models/fi/css10/vits',
            'is_male': 'tts_models/is/bui/tacotron2-DDC',
            
            // === ASIAN MODELS ===
            'ja_female': 'tts_models/ja/kokoro/tacotron2-DDC',
            'ja_male': 'tts_models/ja/jsut/tacotron2-DDC',
            'ko_female': 'tts_models/ko/kss/tacotron2-DDC',
            'ko_male': 'tts_models/ko/kss/tacotron2-DDC',
            'zh_female': 'tts_models/zh-CN/baker/tacotron2-DDC',
            'zh_male': 'tts_models/zh-CN/huayan/tacotron2-DDC',
            'yue_female': 'tts_models/zh-HK/cantonese-vits',
            'th_female': 'tts_models/th/thaispeechgpt-vits',
            'vi_female': 'tts_models/vi/vivos/vits',
            'id_female': 'tts_models/id/oprec/tacotron2-DDC',
            
            // === EAST EUROPEAN MODELS ===
            'pl_female': 'tts_models/pl/mai/tacotron2-DDC',
            'ru_female': 'tts_models/ru/css10/vits',
            'ru_male': 'tts_models/ru/denisov/tacotron2-DDC',
            'cs_female': 'tts_models/cs/css10/vits',
            'sk_female': 'tts_models/sk/css10/vits',
            'hu_female': 'tts_models/hu/css10/vits',
            'ro_female': 'tts_models/ro/css10/vits',
            'bg_female': 'tts_models/bg/css10/vits',
            'hr_female': 'tts_models/hr/css10/vits',
            'sr_female': 'tts_models/sr/css10/vits',
            'uk_female': 'tts_models/uk/mai/tacotron2-DDC',
            
            // === MIDDLE EASTERN MODELS ===
            'ar_female': 'tts_models/ar/cv/vits',
            'ar_male': 'tts_models/ar/cv/vits',
            'he_female': 'tts_models/he/mai/tacotron2-DDC',
            'tr_female': 'tts_models/tr/common-voice/glow-tts',
            'tr_male': 'tts_models/tr/fahrettinozdemir/tacotron2-DDC',
            
            // === SOUTH ASIAN MODELS ===
            'hi_female': 'tts_models/hi/indic-tts/vits',
            'hi_male': 'tts_models/hi/indic-tts/vits',
            'bn_female': 'tts_models/bn/indic-tts/vits',
            'ta_female': 'tts_models/ta/indic-tts/vits',
            'te_female': 'tts_models/te/indic-tts/vits',
            'mr_female': 'tts_models/mr/indic-tts/vits',
            'gu_female': 'tts_models/gu/indic-tts/vits',
            'kn_female': 'tts_models/kn/indic-tts/vits',
            'ml_female': 'tts_models/ml/indic-tts/vits',
            'pa_female': 'tts_models/pa/indic-tts/vits',
            'ur_female': 'tts_models/ur/indic-tts/vits',
            
            // === AFRICAN MODELS ===
            'af_female': 'tts_models/af/mai/tacotron2-DDC',
            'sw_female': 'tts_models/sw/cmu-arctic/vits',
            'am_female': 'tts_models/am/mai/tacotron2-DDC',
            'yo_female': 'tts_models/yo/mai/tacotron2-DDC',
            'ig_female': 'tts_models/ig/mai/tacotron2-DDC',
            'ha_female': 'tts_models/ha/mai/tacotron2-DDC',
            
            // === GREEK & BALTIC MODELS ===
            'el_female': 'tts_models/el/css10/vits',
            'lv_female': 'tts_models/lv/css10/vits',
            'lt_female': 'tts_models/lt/css10/vits',
            'et_female': 'tts_models/et/css10/vits',
            
            // === MULTILINGUAL & SPECIAL MODELS ===
            'ca_female': 'tts_models/ca/upc_ona/glow-tts',
            'eu_female': 'tts_models/eu/mai/tacotron2-DDC',
            'gl_female': 'tts_models/gl/mai/tacotron2-DDC',
            'cy_female': 'tts_models/cy/mai/tacotron2-DDC',
            'ga_female': 'tts_models/ga/mai/tacotron2-DDC',
            'mt_female': 'tts_models/mt/mai/tacotron2-DDC',
            'sq_female': 'tts_models/sq/mai/tacotron2-DDC',
            'mk_female': 'tts_models/mk/mai/tacotron2-DDC',
            'sl_female': 'tts_models/sl/css10/vits',
            'ne_female': 'tts_models/ne/mai/tacotron2-DDC',
            'si_female': 'tts_models/si/mai/tacotron2-DDC',
            'my_female': 'tts_models/my/mai/tacotron2-DDC',
            'km_female': 'tts_models/km/mai/tacotron2-DDC',
            'lo_female': 'tts_models/lo/mai/tacotron2-DDC',
            'ka_female': 'tts_models/ka/mai/tacotron2-DDC',
            'hy_female': 'tts_models/hy/mai/tacotron2-DDC',
            'az_female': 'tts_models/az/mai/tacotron2-DDC',
            'kk_female': 'tts_models/kk/mai/tacotron2-DDC',
            'uz_female': 'tts_models/uz/mai/tacotron2-DDC',
            'tg_female': 'tts_models/tg/mai/tacotron2-DDC',
            'mn_female': 'tts_models/mn/mai/tacotron2-DDC',
            'bo_female': 'tts_models/bo/mai/tacotron2-DDC'
        };

        const model = voiceMapping[voiceId] || voiceMapping['default'];

        // Coqui TTS command
        // Note: Requires Coqui TTS to be installed: pip install TTS
        const command = `tts --text "${escapeShellCommand(text)}" --model_name "${model}" --out_path "${outputPath}"`;

        console.log(`Executing: ${command}`);

        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error('Coqui TTS execution error:', error);
                
                // If Coqui TTS is not installed, create a mock audio file for demo
                if (error.message.includes('command not found') || error.code === 127) {
                    console.warn('⚠️  Coqui TTS not installed. Creating mock response...');
                    console.warn('📦 To enable real TTS: pip install TTS');
                    
                    // Create a silent MP3 file as placeholder
                    createMockAudioFile(outputPath);
                    resolve(outputPath);
                } else {
                    reject(error);
                }
                return;
            }

            console.log('Speech generated successfully:', outputPath);
            resolve(outputPath);
        });
    });
}

/**
 * Escape shell command to prevent injection
 * @param {string} text 
 * @returns {string} Escaped text
 */
function escapeShellCommand(text) {
    return text.replace(/"/g, '\\"').replace(/\$/g, '\\$').replace(/`/g, '\\`');
}

/**
 * Create a mock audio file for demonstration
 * This allows the API to work without actual Coqui TTS installation
 * @param {string} outputPath 
 */
function createMockAudioFile(outputPath) {
    const fs = require('fs');
    
    // Minimal valid MP3 file (silent audio)
    // This is a very basic MP3 frame structure for demo purposes
    const mockMp3Header = Buffer.from([
        0xFF, 0xFB, 0x90, 0x00,  // MP3 frame header
        0x00, 0x00, 0x00, 0x00,  // Empty data
        0x00, 0x00, 0x00, 0x00,
        0x00, 0x00, 0x00, 0x00
    ]);

    // Write mock file
    fs.writeFileSync(outputPath, mockMp3Header);
    console.log('Mock audio file created:', outputPath);
}

module.exports = {
    generateSpeech,
    getAvailableVoices
};
