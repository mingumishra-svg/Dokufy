# SEVAK - AI Document Assistant
## Complete Project Plan & Technical Specification

---

## 1. APP OVERVIEW

**App Name:** Sevak - AI Document Assistant
**Tagline:** "Aapke Documents Ka Digital Sevak"
**Target Platform:** Android (API 24+, Android 7.0+)
**Primary Language:** Hindi + English (Bilingual)
**Target Audience:** Indian users managing personal documents

---

## 2. COMPLETE FEATURE LIST

### 2.1 Core Features (MVP - Phase 1)

| Feature | Description | Priority |
|---------|-------------|----------|
| Document Scanning | Camera-based document capture with edge detection | P0 |
| OCR Text Extraction | Extract text from scanned documents (Hindi + English) | P0 |
| Document Storage | Local encrypted storage for documents | P0 |
| Category Management | Auto & manual categorization (10+ categories) | P0 |
| Expiry Tracking | Track document expiry dates | P0 |
| Smart Reminders | Push notifications for expiring documents | P0 |
| Search | Full-text search across all documents | P0 |
| Export/Share | Export as PDF, share via apps | P0 |

### 2.2 AI Features (Phase 2)

| Feature | Description | AI Model |
|---------|-------------|----------|
| Auto-Classification | Detect document type automatically | On-device ML |
| Smart Field Extraction | Extract name, date, number from docs | ML Kit / Gemini |
| AI Summary | Generate document summaries | Gemini API |
| Voice Assistant | Voice commands for hands-free use | Speech-to-Text + Gemini |
| Smart Search | Natural language document queries | Gemini API |
| Duplicate Detection | Find similar/duplicate documents | On-device ML |

### 2.3 Security Features (Phase 1)

| Feature | Description |
|---------|-------------|
| Biometric Lock | Fingerprint / Face unlock |
| PIN Lock | 4-6 digit backup PIN |
| Auto-Lock | Lock after inactivity timeout |
| Encrypted Storage | AES-256 encryption for all data |
| Secure Backup | Encrypted Google Drive backup |

### 2.4 Advanced Features (Phase 3)

| Feature | Description |
|---------|-------------|
| Multi-page Documents | Combine multiple scans into one doc |
| Document Templates | Pre-defined templates for common docs |
| Family Sharing | Share docs with family members |
| Cloud Sync | Cross-device synchronization |
| Widget | Home screen widget for quick access |
| Dark/Light Theme | Theme customization |

---

## 3. TECHNOLOGY STACK

### 3.1 Android Development

```
┌─────────────────────────────────────────────────────────┐
│                    TECH STACK                           │
├─────────────────────────────────────────────────────────┤
│  Language:        Kotlin (100%)                         │
│  Min SDK:         24 (Android 7.0)                      │
│  Target SDK:      34 (Android 14)                       │
│  Architecture:    MVVM + Clean Architecture             │
│  UI Framework:    Jetpack Compose                       │
│  Build System:    Gradle (Kotlin DSL)                   │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Libraries & Dependencies

#### UI & Navigation
| Library | Purpose | Version |
|---------|---------|---------|
| Jetpack Compose | Modern UI toolkit | Latest |
| Material 3 | Design system | Latest |
| Navigation Compose | Screen navigation | Latest |
| Accompanist | Compose utilities | Latest |

#### Data & Storage
| Library | Purpose | Version |
|---------|---------|---------|
| Room | Local database | Latest |
| DataStore | Preferences storage | Latest |
| SQLCipher | Database encryption | Latest |
| Coil | Image loading | Latest |

#### Camera & ML
| Library | Purpose | Version |
|---------|---------|---------|
| CameraX | Camera functionality | Latest |
| ML Kit Text Recognition | OCR (Free, on-device) | Latest |
| ML Kit Document Scanner | Edge detection | Latest |
| TensorFlow Lite | Custom ML models | Latest |

#### Networking & AI
| Library | Purpose | Version |
|---------|---------|---------|
| Retrofit | API calls | Latest |
| OkHttp | HTTP client | Latest |
| Gemini SDK | AI features | Latest |
| Google Drive API | Cloud backup | Latest |

#### Architecture & DI
| Library | Purpose | Version |
|---------|---------|---------|
| Hilt | Dependency Injection | Latest |
| Coroutines | Async programming | Latest |
| Flow | Reactive streams | Latest |
| WorkManager | Background tasks | Latest |

#### Security
| Library | Purpose | Version |
|---------|---------|---------|
| BiometricPrompt | Biometric auth | Latest |
| EncryptedSharedPrefs | Secure storage | Latest |
| Security Crypto | Encryption | Latest |

---

## 4. PROJECT STRUCTURE

```
Sevak-App/
├── app/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/sevak/app/
│   │   │   │   ├── data/
│   │   │   │   │   ├── local/
│   │   │   │   │   │   ├── database/
│   │   │   │   │   │   │   ├── SevakDatabase.kt
│   │   │   │   │   │   │   ├── dao/
│   │   │   │   │   │   │   └── entities/
│   │   │   │   │   │   └── datastore/
│   │   │   │   │   ├── remote/
│   │   │   │   │   │   ├── api/
│   │   │   │   │   │   └── dto/
│   │   │   │   │   └── repository/
│   │   │   │   │
│   │   │   │   ├── domain/
│   │   │   │   │   ├── model/
│   │   │   │   │   ├── repository/
│   │   │   │   │   └── usecase/
│   │   │   │   │
│   │   │   │   ├── presentation/
│   │   │   │   │   ├── ui/
│   │   │   │   │   │   ├── screens/
│   │   │   │   │   │   │   ├── home/
│   │   │   │   │   │   │   ├── scan/
│   │   │   │   │   │   │   ├── document/
│   │   │   │   │   │   │   ├── search/
│   │   │   │   │   │   │   ├── assistant/
│   │   │   │   │   │   │   ├── reminders/
│   │   │   │   │   │   │   └── settings/
│   │   │   │   │   │   ├── components/
│   │   │   │   │   │   └── theme/
│   │   │   │   │   └── viewmodel/
│   │   │   │   │
│   │   │   │   ├── di/
│   │   │   │   │   └── modules/
│   │   │   │   │
│   │   │   │   ├── ml/
│   │   │   │   │   ├── ocr/
│   │   │   │   │   ├── classification/
│   │   │   │   │   └── extraction/
│   │   │   │   │
│   │   │   │   ├── security/
│   │   │   │   │   ├── biometric/
│   │   │   │   │   ├── encryption/
│   │   │   │   │   └── auth/
│   │   │   │   │
│   │   │   │   ├── service/
│   │   │   │   │   ├── notification/
│   │   │   │   │   └── backup/
│   │   │   │   │
│   │   │   │   ├── util/
│   │   │   │   │
│   │   │   │   └── SevakApplication.kt
│   │   │   │
│   │   │   ├── res/
│   │   │   │   ├── drawable/
│   │   │   │   ├── values/
│   │   │   │   ├── values-hi/  (Hindi strings)
│   │   │   │   └── xml/
│   │   │   │
│   │   │   └── AndroidManifest.xml
│   │   │
│   │   ├── test/
│   │   └── androidTest/
│   │
│   └── build.gradle.kts
│
├── buildSrc/
│   └── Dependencies.kt
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API_DOCUMENTATION.md
│   ├── SECURITY.md
│   └── CONTRIBUTING.md
│
├── design/
│   ├── mockups/
│   ├── icons/
│   └── screenshots/
│
├── scripts/
│   ├── setup.sh
│   └── release.sh
│
├── .github/
│   ├── workflows/
│   │   ├── build.yml
│   │   ├── test.yml
│   │   └── release.yml
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── gradle/
├── .gitignore
├── README.md
├── LICENSE
├── CHANGELOG.md
├── PROJECT_PLAN.md
└── settings.gradle.kts
```

---

## 5. DATABASE SCHEMA

### 5.1 Documents Table
```kotlin
@Entity(tableName = "documents")
data class DocumentEntity(
    @PrimaryKey val id: String,
    val title: String,
    val category: String,
    val imagePath: String,
    val thumbnailPath: String,
    val ocrText: String?,
    val aiSummary: String?,
    val expiryDate: Long?,
    val reminderDays: Int?,
    val isStarred: Boolean = false,
    val tags: List<String> = emptyList(),
    val metadata: Map<String, String> = emptyMap(),
    val createdAt: Long,
    val updatedAt: Long
)
```

### 5.2 Categories Table
```kotlin
@Entity(tableName = "categories")
data class CategoryEntity(
    @PrimaryKey val id: String,
    val name: String,
    val nameHindi: String,
    val icon: String,
    val color: String,
    val documentCount: Int = 0,
    val isDefault: Boolean = false
)
```

### 5.3 Reminders Table
```kotlin
@Entity(tableName = "reminders")
data class ReminderEntity(
    @PrimaryKey val id: String,
    val documentId: String,
    val reminderDate: Long,
    val isNotified: Boolean = false,
    val notificationType: String // "expiry", "custom"
)
```

---

## 6. API INTEGRATION

### 6.1 Gemini AI API
```kotlin
// API Configuration
object GeminiConfig {
    const val BASE_URL = "https://generativelanguage.googleapis.com/v1/"
    const val MODEL = "gemini-pro"
    const val VISION_MODEL = "gemini-pro-vision"
}

// Use Cases
- Document Classification
- Text Summarization
- Smart Field Extraction
- Natural Language Search
- Voice Command Processing
```

### 6.2 Google Drive API
```kotlin
// Backup Service
- Encrypted backup upload
- Restore from backup
- Auto-sync on WiFi
```

---

## 7. SECURITY IMPLEMENTATION

### 7.1 Data Encryption
```kotlin
// AES-256 Encryption for:
- Document images
- OCR text
- Database (SQLCipher)
- Backup files
```

### 7.2 Authentication Flow
```
App Launch
    │
    ▼
Check Lock Status
    │
    ├── Not Locked → Home Screen
    │
    └── Locked
         │
         ▼
    Biometric Prompt
         │
         ├── Success → Home Screen
         │
         └── Fallback → PIN Entry
                          │
                          └── Success → Home Screen
```

---

## 8. DEVELOPMENT PHASES

### Phase 1: MVP (4-6 weeks)
- [ ] Project setup & architecture
- [ ] Camera scanning with edge detection
- [ ] OCR integration (ML Kit)
- [ ] Local storage with encryption
- [ ] Basic CRUD operations
- [ ] Category management
- [ ] Search functionality
- [ ] Export/Share feature
- [ ] Basic dark/light theme

### Phase 2: AI Features (3-4 weeks)
- [ ] Gemini API integration
- [ ] Auto-classification
- [ ] AI summary generation
- [ ] Voice assistant
- [ ] Smart search
- [ ] Field extraction

### Phase 3: Advanced (3-4 weeks)
- [ ] Biometric authentication
- [ ] Google Drive backup
- [ ] Push notifications
- [ ] Multi-page documents
- [ ] Widget
- [ ] Performance optimization

### Phase 4: Polish (2 weeks)
- [ ] UI/UX refinement
- [ ] Testing & bug fixes
- [ ] Play Store preparation
- [ ] Documentation

---

## 9. COST ESTIMATION

### Development Costs (Free/Open Source)
| Item | Cost |
|------|------|
| Android Studio | Free |
| Kotlin | Free |
| Jetpack Libraries | Free |
| ML Kit (OCR) | Free |
| GitHub | Free |

### Running Costs (Monthly)
| Service | Free Tier | Paid Estimate |
|---------|-----------|---------------|
| Gemini API | 60 req/min free | ~$5-20/month |
| Google Drive API | 15GB free | Free for most users |
| Firebase (optional) | Spark plan free | ~$0-25/month |

**Total Estimated Cost:** $0-50/month (depending on usage)

---

## 10. PLAY STORE REQUIREMENTS

### App Details
- App Name: Sevak - AI Document Assistant
- Package: com.sevak.app
- Category: Productivity
- Content Rating: Everyone
- Price: Free (with optional premium)

### Required Assets
- [ ] App icon (512x512)
- [ ] Feature graphic (1024x500)
- [ ] Screenshots (phone + tablet)
- [ ] Privacy Policy URL
- [ ] Short description (80 chars)
- [ ] Full description (4000 chars)

### Permissions Needed
```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.USE_BIOMETRIC" />
```

---

## 11. TIMELINE

```
Week 1-2:   Project Setup + Architecture
Week 3-4:   Camera + OCR + Storage
Week 5-6:   UI Screens + Navigation
Week 7-8:   AI Integration
Week 9-10:  Security + Backup
Week 11-12: Testing + Polish
Week 13:    Play Store Submission
```

---

## 12. TEAM & CONTACTS

**Project Lead:** Amit Kumar
**Repository:** github.com/amitkumarmech/Sevak-App
**Design Reference:** sevak-mock/ folder

---

*Document Version: 1.0*
*Last Updated: February 2026*
