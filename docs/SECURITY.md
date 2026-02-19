# Security Documentation

## Overview

Sevak implements multiple layers of security to protect user documents and data.

## Security Features

### 1. Authentication

#### Biometric Authentication
```kotlin
// Supported methods
- Fingerprint (Class 3)
- Face Unlock (Class 2/3)
- Iris (where available)
```

#### PIN Fallback
- 4-6 digit PIN
- Rate limiting (5 attempts, then lockout)
- Encrypted PIN storage

### 2. Data Encryption

#### At Rest
| Data Type | Encryption |
|-----------|------------|
| Database | SQLCipher (AES-256) |
| Images | AES-256-GCM |
| Preferences | EncryptedSharedPreferences |
| Backups | AES-256 + user password |

#### In Transit
- TLS 1.3 for all API calls
- Certificate pinning for critical APIs

### 3. Key Management

```
┌─────────────────────────────────────────┐
│           Android Keystore              │
├─────────────────────────────────────────┤
│  Master Key (hardware-backed)           │
│         │                               │
│         ├── Database Encryption Key     │
│         ├── File Encryption Key         │
│         └── Backup Encryption Key       │
└─────────────────────────────────────────┘
```

## Implementation Details

### Database Encryption (SQLCipher)

```kotlin
val passphrase = generateSecurePassphrase()
val factory = SupportFactory(passphrase)

Room.databaseBuilder(context, SevakDatabase::class.java, "sevak.db")
    .openHelperFactory(factory)
    .build()
```

### File Encryption

```kotlin
object FileEncryption {
    fun encryptFile(file: File, key: SecretKey): EncryptedFile {
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, key)
        // ... encryption logic
    }
}
```

### Biometric Setup

```kotlin
val biometricPrompt = BiometricPrompt(
    activity,
    executor,
    object : BiometricPrompt.AuthenticationCallback() {
        override fun onAuthenticationSucceeded(result: AuthenticationResult) {
            // Unlock app
        }
    }
)

val promptInfo = BiometricPrompt.PromptInfo.Builder()
    .setTitle("Unlock Sevak")
    .setAllowedAuthenticators(BIOMETRIC_STRONG or DEVICE_CREDENTIAL)
    .build()
```

## Security Best Practices

### DO
- Store keys in Android Keystore
- Use hardware-backed security when available
- Implement proper session management
- Clear sensitive data from memory
- Use secure random for key generation

### DON'T
- Store plain-text credentials
- Log sensitive information
- Use deprecated crypto algorithms
- Disable certificate validation
- Store keys in SharedPreferences

## Permissions

### Required Permissions

| Permission | Reason | Security Impact |
|------------|--------|-----------------|
| CAMERA | Document scanning | Low |
| READ_STORAGE | Import photos | Medium |
| WRITE_STORAGE | Save exports | Medium |
| INTERNET | AI features, backup | Medium |
| USE_BIOMETRIC | App lock | None |
| POST_NOTIFICATIONS | Reminders | Low |

### NOT Requested

| Permission | Reason |
|------------|--------|
| READ_SMS | Not needed |
| READ_CONTACTS | Not needed |
| LOCATION | Not needed |
| CALL_LOG | Not needed |
| RECORD_AUDIO | Voice uses system STT |

## Backup Security

### Google Drive Backup

```
User Password
     │
     ▼
┌─────────────┐
│   PBKDF2    │ ──────► Derived Key
└─────────────┘
     │
     ▼
┌─────────────┐
│  AES-256    │ ──────► Encrypted Backup
└─────────────┘
     │
     ▼
┌─────────────┐
│Google Drive │ ──────► Cloud Storage
└─────────────┘
```

### Restore Process

1. Download encrypted backup
2. Request user password
3. Derive key using PBKDF2
4. Decrypt backup
5. Import data

## Vulnerability Reporting

Found a security issue? Please report responsibly:

1. **DO NOT** create public GitHub issues
2. Email: security@sevakapp.com
3. Include:
   - Description of vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

We aim to respond within 48 hours.

## Security Audit Checklist

- [ ] SQLCipher encryption enabled
- [ ] Keystore integration working
- [ ] Biometric authentication functional
- [ ] No sensitive data in logs
- [ ] ProGuard/R8 obfuscation enabled
- [ ] Certificate pinning active
- [ ] Backup encryption verified
- [ ] Root/tamper detection (optional)

## Compliance

### Data Handling
- GDPR compliant data practices
- Data minimization principle
- User data export capability
- Account deletion support

### Privacy
- No analytics without consent
- No third-party trackers
- Transparent data usage
- Clear privacy policy
