# 🌐 Language Translator

A modern, sleek web-based language translator supporting 20+ languages with real-time translation, text-to-speech, and copy-to-clipboard functionality.

## ✨ Features

- 🔤 **20+ Languages Supported** - Translate between English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Chinese, Korean, Arabic, Hindi, Telugu, Tamil, Malayalam, Kannada, Gujarati, Bengali, Ukrainian, and Polish
- ⚡ **Instant Translation** - Real-time translation using MyMemory Translation API
- 🔊 **Text-to-Speech** - Listen to translations with Web Speech API
- 📋 **Copy to Clipboard** - Easily copy translated text
- 🎨 **Modern Dark UI** - Beautiful glass-morphism design with gradient accents
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- ⌨️ **Keyboard Shortcut** - Press Ctrl+Enter for quick translation
- 🚀 **No API Key Required** - Uses free translation APIs

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with glass-morphism effects, gradients, and animations
- **Vanilla JavaScript** - Pure JS with no dependencies
- **MyMemory Translation API** - Free translation service
- **Web Speech API** - Browser-native text-to-speech

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for translation API

### Installation

1. **Clone or download the repository**
   ```bash
   git clone https://github.com/yourusername/Language-Translator.git
   cd Language-Translator
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or serve with a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   ```

3. **Start translating!**

## 📖 How to Use

1. **Enter Text** - Type or paste text in the "Enter text here..." textarea
2. **Select Languages** - Choose source language on the left, target language on the right
3. **Click Translate** - Press the "Translate" button or use Ctrl+Enter shortcut
4. **Copy or Speak** - 
   - Click 📋 Copy to copy the translated text
   - Click 🔊 Speak to hear the translation

## 🌍 Supported Languages

| Code | Language |
|------|----------|
| en | English |
| es | Spanish |
| fr | French |
| de | German |
| it | Italian |
| pt | Portuguese |
| ru | Russian |
| ja | Japanese |
| zh | Chinese (Simplified) |
| ko | Korean |
| ar | Arabic |
| hi | Hindi |
| te | Telugu |
| ta | Tamil |
| ml | Malayalam |
| kn | Kannada (ಕನ್ನಡ) |
| gu | Gujarati |
| bn | Bengali |
| uk | Ukrainian |
| pl | Polish |

## 🎨 Design Features

- **Dark Theme** - Easy on the eyes with professional dark blue/purple gradient
- **Glass-Morphism** - Modern frosted glass effect with blur
- **Smooth Animations** - Fade-in and scale effects for enhanced UX
- **Gradient Accents** - Cyan and purple gradient buttons
- **Glow Effects** - Focus states with cyan glow
- **Custom Scrollbars** - Styled cyan scrollbars
- **Responsive Layout** - Adapts to all screen sizes

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl + Enter | Translate text |
| Tab | Navigate between fields |
| Escape | Clear focus |

## 🔧 API Information

### MyMemory Translation API

- **Base URL**: `https://api.mymemory.translated.net/get`
- **Rate Limit**: 30 requests per minute
- **Authentication**: No API key required
- **Response Format**: JSON

### Web Speech API

- Supported in all modern browsers
- Languages vary by browser
- Requires user permission for microphone (if using speech recognition)

## ⚠️ Limitations

- Translation quality depends on MyMemory API
- Text-to-speech language support varies by browser
- Rate limited to 30 requests per minute per IP
- Requires active internet connection

## 🐛 Troubleshooting

### "Translation failed" error
- Check your internet connection
- Try a different language pair
- Wait a few minutes and try again (rate limit issue)

### Text-to-speech not working
- Ensure your browser supports Web Speech API
- Try a different language
- Check browser console for errors

### UI looks broken
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Check that CSS file is loading correctly

## 📁 Project Structure

```
Language-Translator/
├── index.html      # Main HTML structure
├── style.css       # Modern styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🚀 Future Enhancements

- [ ] Add translation history
- [ ] Implement pronunciation guide
- [ ] Add document upload translation
- [ ] Create language detection feature
- [ ] Add custom theme options
- [ ] Implement offline mode with service workers
- [ ] Add translation caching

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 💬 Support

If you encounter any issues or have questions:
1. Check the Troubleshooting section
2. Review the console for error messages
3. Verify your internet connection
4. Try a different browser

## 🙏 Acknowledgments

- MyMemory for the free translation API
- Web Speech API for text-to-speech functionality
- Modern CSS techniques for beautiful UI design

## 📞 Contact

For questions or feedback, feel free to reach out!

---

**Happy Translating! 🌍✨**

*Made with ❤️ by Language Translator Team*