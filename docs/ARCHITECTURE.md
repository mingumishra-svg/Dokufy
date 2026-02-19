# Architecture Documentation

## Overview

Dokufy follows **Clean Architecture** principles combined with **MVVM** pattern for the presentation layer.

## Architecture Layers

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │
│  │   Compose   │  │  ViewModel  │  │   State     │      │
│  │   Screens   │  │             │  │   Holders   │      │
│  └─────────────┘  └─────────────┘  └─────────────┘      │
├─────────────────────────────────────────────────────────┤
│                      DOMAIN                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │
│  │   UseCases  │  │   Models    │  │  Repository │      │
│  │             │  │             │  │  Interfaces │      │
│  └─────────────┘  └─────────────┘  └─────────────┘      │
├─────────────────────────────────────────────────────────┤
│                       DATA                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │
│  │    Room     │  │  DataStore  │  │   Remote    │      │
│  │   Database  │  │             │  │    API      │      │
│  └─────────────┘  └─────────────┘  └─────────────┘      │
└─────────────────────────────────────────────────────────┘
```

## Layer Details

### 1. Presentation Layer
- **Compose Screens**: UI components built with Jetpack Compose
- **ViewModels**: Hold UI state and handle user interactions
- **State Holders**: Manage complex UI state

### 2. Domain Layer
- **Use Cases**: Single responsibility business logic
- **Models**: Core business entities
- **Repository Interfaces**: Abstractions for data access

### 3. Data Layer
- **Room Database**: Local persistent storage
- **DataStore**: User preferences
- **Remote API**: Gemini AI, Google Drive

## Data Flow

```
User Action
    │
    ▼
┌─────────┐
│ Compose │ ──────► UI Event
│  Screen │
└─────────┘
    │
    ▼
┌─────────┐
│ViewModel│ ──────► Process Event
└─────────┘
    │
    ▼
┌─────────┐
│ UseCase │ ──────► Business Logic
└─────────┘
    │
    ▼
┌─────────┐
│Repository│ ──────► Data Operations
└─────────┘
    │
    ▼
┌─────────┐
│Database │ ──────► Persist/Retrieve
└─────────┘
    │
    ▼
Result flows back up via StateFlow/Flow
```

## Module Dependencies

```kotlin
// Dependency direction: Outer → Inner
presentation → domain → data
     ↓           ↓        ↓
    di ←─────────┴────────┘
```

## Key Patterns Used

### 1. Repository Pattern
Abstracts data sources from business logic.

```kotlin
interface DocumentRepository {
    fun getDocuments(): Flow<List<Document>>
    suspend fun saveDocument(document: Document)
    suspend fun deleteDocument(id: String)
}
```

### 2. Use Case Pattern
Single responsibility business operations.

```kotlin
class ScanDocumentUseCase @Inject constructor(
    private val repository: DocumentRepository,
    private val ocrService: OcrService
) {
    suspend operator fun invoke(imagePath: String): Result<Document>
}
```

### 3. State Management
Unidirectional data flow with StateFlow.

```kotlin
data class HomeUiState(
    val documents: List<Document> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class HomeViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(HomeUiState())
    val uiState: StateFlow<HomeUiState> = _uiState.asStateFlow()
}
```

## Security Architecture

```
┌────────────────────────────────────────┐
│           Security Layer               │
├────────────────────────────────────────┤
│  BiometricManager  │  EncryptionManager│
│         │          │          │        │
│    Fingerprint     │      AES-256      │
│    Face Unlock     │      SQLCipher    │
└────────────────────────────────────────┘
```

## ML/AI Pipeline

```
Image Input
    │
    ▼
┌─────────────┐
│ ML Kit OCR  │ ──────► Text Extraction
└─────────────┘
    │
    ▼
┌─────────────┐
│TensorFlow   │ ──────► Classification
│Lite Model   │
└─────────────┘
    │
    ▼
┌─────────────┐
│ Gemini API  │ ──────► Summarization
└─────────────┘         Smart Search
                        Voice Commands
```

## Testing Strategy

| Layer | Test Type | Tools |
|-------|-----------|-------|
| Presentation | UI Tests | Compose Testing |
| ViewModel | Unit Tests | JUnit, Mockk |
| Domain | Unit Tests | JUnit |
| Data | Integration | Room Testing |
