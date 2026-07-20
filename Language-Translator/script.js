// DOM Elements
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');
const translateBtn = document.getElementById('translateBtn');
const copyBtn = document.getElementById('copyBtn');
const speakBtn = document.getElementById('speakBtn');
const voiceBtn = document.getElementById('voiceBtn');

// Speech Recognition Setup
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;
let voiceTimeoutId = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  
  // Performance optimization
  try {
    recognition.lang = 'en-US';
  } catch (e) {
    console.warn('Could not set initial language');
  }
}

// Language code mapping for translation API
const languageMap = {
  'en': 'en',
  'es': 'es',
  'fr': 'fr',
  'de': 'de',
  'it': 'it',
  'pt': 'pt',
  'ru': 'ru',
  'ja': 'ja',
  'zh': 'zh',
  'ko': 'ko',
  'ar': 'ar',
  'hi': 'hi',
  'te': 'te',
  'ta': 'ta',
  'ml': 'ml',
  'kn': 'kn',
  'gu': 'gu',
  'bn': 'bn',
  'uk': 'uk',
  'pl': 'pl'
};

// Language code mapping for speech synthesis and recognition
const speechLangMap = {
  'en': 'en-US',
  'es': 'es-ES',
  'fr': 'fr-FR',
  'de': 'de-DE',
  'it': 'it-IT',
  'pt': 'pt-BR',
  'ru': 'ru-RU',
  'ja': 'ja-JP',
  'zh': 'zh-CN',
  'ko': 'ko-KR',
  'ar': 'ar-SA',
  'hi': 'hi-IN',
  'te': 'te-IN',
  'ta': 'ta-IN',
  'ml': 'ml-IN',
  'kn': 'kn-IN',
  'gu': 'gu-IN',
  'bn': 'bn-IN',
  'uk': 'uk-UA',
  'pl': 'pl-PL'
};

// Translate function using MyMemory Translation API with caching
const translationCache = {};

async function translateText() {
  const text = inputText.value.trim();
  
  if (!text) {
    alert('Please enter text to translate');
    return;
  }

  const source = sourceLang.value;
  const target = targetLang.value;

  if (source === target) {
    outputText.value = text;
    return;
  }

  // Check cache
  const cacheKey = `${source}|${target}|${text}`;
  if (translationCache[cacheKey]) {
    outputText.value = translationCache[cacheKey];
    return;
  }

  try {
    translateBtn.textContent = 'Translating...';
    translateBtn.disabled = true;

    // Using MyMemory Translation API (free, no key required)
    const encodedText = encodeURIComponent(text);
    const sourceLangCode = languageMap[source] || source;
    const targetLangCode = languageMap[target] || target;

    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=${sourceLangCode}|${targetLangCode}`,
      { timeout: 10000 }
    );

    const data = await response.json();

    if (data.responseStatus === 200) {
      const translatedText = data.responseData.translatedText;
      outputText.value = translatedText;
      // Cache the result
      translationCache[cacheKey] = translatedText;
    } else {
      outputText.value = 'Translation failed. Please try again.';
    }
  } catch (error) {
    console.error('Translation error:', error);
    outputText.value = 'Error: Could not translate. Please check your internet connection.';
  } finally {
    translateBtn.textContent = 'Translate';
    translateBtn.disabled = false;
  }
}

// Copy to clipboard function with modern Clipboard API
async function copyToClipboard() {
  if (!outputText.value) {
    alert('Nothing to copy');
    return;
  }

  try {
    // Use modern Clipboard API if available
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(outputText.value);
    } else {
      // Fallback for older browsers
      outputText.select();
      document.execCommand('copy');
    }

    // Visual feedback
    const originalText = copyBtn.textContent;
    copyBtn.textContent = '✓ Copied!';
    copyBtn.disabled = true;
    
    setTimeout(() => {
      copyBtn.textContent = originalText;
      copyBtn.disabled = false;
    }, 2000);
  } catch (error) {
    console.error('Copy error:', error);
    alert('Failed to copy text');
  }
}

// Text-to-speech function with optimizations
function speakText() {
  const text = outputText.value;

  if (!text) {
    alert('No translated text to speak');
    return;
  }

  // Use Web Speech API
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const targetLangCode = speechLangMap[targetLang.value] || languageMap[targetLang.value] || targetLang.value;

    // Set language code for speech synthesis
    utterance.lang = targetLangCode;
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1;
    utterance.volume = 1;

    // Visual feedback
    const originalText = speakBtn.textContent;
    speakBtn.textContent = '🔊 Speaking...';
    speakBtn.disabled = true;

    utterance.onstart = () => {
      console.log('Speech synthesis started');
    };

    utterance.onend = () => {
      speakBtn.textContent = originalText;
      speakBtn.disabled = false;
      console.log('Speech synthesis ended');
    };

    utterance.onerror = (event) => {
      speakBtn.textContent = originalText;
      speakBtn.disabled = false;
      console.error('Speech synthesis error:', event.error);
      alert('Speech synthesis not available for this language');
    };

    speechSynthesis.speak(utterance);
  } else {
    alert('Speech synthesis not supported in your browser');
  }
}

// Voice input function with optimization
function startVoiceInput() {
  if (!recognition) {
    alert('Speech Recognition not supported in your browser. Please use Chrome, Firefox, or Edge.');
    return;
  }

  if (isListening) {
    // Stop listening
    recognition.stop();
    stopVoiceInput();
    return;
  }

  try {
    // Set language for speech recognition
    const sourceLangCode = speechLangMap[sourceLang.value] || languageMap[sourceLang.value] || sourceLang.value;
    recognition.lang = sourceLangCode;

    isListening = true;
    voiceBtn.textContent = '🎤 Listening...';
    voiceBtn.style.backgroundColor = 'rgba(0, 212, 255, 0.3)';
    voiceBtn.style.borderColor = '#00d4ff';
    voiceBtn.disabled = true;

    // Set auto-stop after 10 seconds of silence
    if (voiceTimeoutId) clearTimeout(voiceTimeoutId);
    voiceTimeoutId = setTimeout(() => {
      if (isListening) {
        recognition.stop();
      }
    }, 10000);

    recognition.start();
  } catch (error) {
    console.error('Voice input error:', error);
    stopVoiceInput();
  }
}

// Helper function to stop voice input
function stopVoiceInput() {
  isListening = false;
  if (voiceTimeoutId) clearTimeout(voiceTimeoutId);
  voiceBtn.textContent = '🎤';
  voiceBtn.style.backgroundColor = '';
  voiceBtn.style.borderColor = '';
  voiceBtn.disabled = false;
}

// Speech Recognition event handlers
if (recognition) {
  let interimTranscript = '';
  let finalTranscript = '';

  recognition.onstart = () => {
    console.log('Voice recognition started');
    finalTranscript = '';
  };

  recognition.onresult = (event) => {
    interimTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;

      // Normalize transcript
      const normalizedTranscript = transcript.trim();

      if (event.results[i].isFinal) {
        finalTranscript += normalizedTranscript + ' ';
      } else {
        interimTranscript += normalizedTranscript;
      }
    }

    // Update textarea with recognized text
    if (finalTranscript) {
      inputText.value += finalTranscript;
      finalTranscript = '';
    }
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    let errorMessage = 'Recognition error occurred.';
    
    switch (event.error) {
      case 'no-speech':
        errorMessage = 'No speech detected. Please speak clearly and try again.';
        break;
      case 'network':
        errorMessage = 'Network error. Please check your internet connection.';
        break;
      case 'audio-capture':
        errorMessage = 'No microphone found. Please check your microphone settings.';
        break;
      case 'not-allowed':
        errorMessage = 'Microphone access denied. Please allow microphone access.';
        break;
    }
    
    alert(errorMessage);
    stopVoiceInput();
  };

  recognition.onend = () => {
    stopVoiceInput();
    console.log('Voice recognition ended');
  };
}

// Event listeners
translateBtn.addEventListener('click', translateText);
copyBtn.addEventListener('click', copyToClipboard);
speakBtn.addEventListener('click', speakText);
voiceBtn.addEventListener('click', startVoiceInput);

// Allow Enter key to translate
inputText.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') {
    translateText();
  }
});

// Auto-translate on input change (optional - can be commented out)
inputText.addEventListener('input', () => {
  if (inputText.value.length > 0) {
    // You can set a timer here for auto-translate
  }
});

console.log('Language Translator initialized successfully!');