# Dokufy - AI Document Assistant

<p align="center">
  <img src="design/icons/app_icon.png" alt="Dokufy Logo" width="120" height="120">
</p>

<p align="center">
  <strong>Your Smart Document Companion</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#screenshots">Screenshots</a> •
  <a href="#installation">Installation</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#contributing">Contributing</a>
</p>

---

## Overview

**Dokufy** is a modern, AI-powered document management app that helps you scan, organize, and manage all your important documents with intelligent features like auto-categorization, expiry reminders, and voice assistance. Built for global users with privacy-first approach.

## Features

### Core Features
- **Smart Document Scanning** - Camera-based scanning with automatic edge detection
- **OCR Text Extraction** - Extract text from documents (Multi-language support)
- **Auto-Categorization** - AI automatically detects document type
- **Expiry Tracking** - Never miss document renewals
- **Smart Reminders** - Push notifications before expiry
- **Full-Text Search** - Search across all document content
- **Export & Share** - Export as PDF, share via any app

### AI-Powered Features
- **AI Summary** - Get quick summaries of long documents
- **Voice Assistant** - Hands-free document management
- **Smart Field Extraction** - Auto-extract names, dates, numbers
- **Natural Language Search** - "Show my expiring insurance"

### Security Features
- **Biometric Lock** - Fingerprint & Face unlock
- **PIN Protection** - Backup PIN access
- **Encrypted Storage** - AES-256 encryption
- **Secure Cloud Backup** - Encrypted Google Drive backup

## Screenshots

<p align="center">
  <img src="design/screenshots/home.png" width="200">
  <img src="design/screenshots/scan.png" width="200">
  <img src="design/screenshots/document.png" width="200">
  <img src="design/screenshots/assistant.png" width="200">
</p>

## Tech Stack

| Category | Technology |
|----------|------------|
| Language | Kotlin |
| UI | Jetpack Compose |
| Architecture | MVVM + Clean Architecture |
| DI | Hilt |
| Database | Room + SQLCipher |
| Camera | CameraX |
| OCR | ML Kit Text Recognition |
| AI | Google Gemini API |
| Async | Coroutines + Flow |

## Requirements

- Android 7.0 (API 24) or higher
- Camera permission for scanning
- Internet for AI features (optional)

## Installation

### From Play Store
Coming soon...

### Build from Source

1. Clone the repository
```bash
git clone https://github.com/amitkumarmech/Dokufy.git
cd Dokufy
```

2. Open in Android Studio (Hedgehog or later)

3. Add your API keys in `local.properties`:
```properties
GEMINI_API_KEY=your_gemini_api_key
```

4. Build and run
```bash
./gradlew assembleDebug
```

## Project Structure

```
app/src/main/java/com/dokufy/app/
├── data/           # Data layer (Room, API, Repository)
├── domain/         # Business logic (UseCases, Models)
├── presentation/   # UI layer (Compose, ViewModels)
├── di/             # Dependency Injection
├── ml/             # ML/AI related code
├── security/       # Auth & Encryption
├── service/        # Background services
└── util/           # Utilities
```

## Configuration

### Environment Variables
Create `local.properties` in project root:
```properties
GEMINI_API_KEY=your_key_here
GOOGLE_DRIVE_CLIENT_ID=your_client_id
```

### Build Variants
- `debug` - Development build with logging
- `release` - Production build with ProGuard

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

- [x] Project setup
- [ ] MVP features (Phase 1)
- [ ] AI integration (Phase 2)
- [ ] Advanced features (Phase 3)
- [ ] Play Store release

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

## Acknowledgements

- [ML Kit](https://developers.google.com/ml-kit) for OCR
- [Google Gemini](https://ai.google.dev/) for AI features
- [Jetpack Compose](https://developer.android.com/jetpack/compose) for modern UI

## Contact

**Amit Kumar**
- GitHub: [@amitkumarmech](https://github.com/amitkumarmech)

---

<p align="center">Made with ❤️ for everyone</p>
