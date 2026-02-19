# Contributing to Sevak

Thank you for your interest in contributing to Sevak! This document provides guidelines and information for contributors.

## Code of Conduct

Please be respectful and constructive in all interactions. We welcome contributors of all backgrounds and experience levels.

## Getting Started

### Prerequisites
- Android Studio Hedgehog (2023.1.1) or later
- JDK 17
- Android SDK 34
- Git

### Setup

1. **Fork the repository**
   ```bash
   # Click "Fork" on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/Sevak-App.git
   cd Sevak-App
   ```

2. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/amitkumarmech/Sevak-App.git
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Setup API keys** (for AI features)
   ```properties
   # local.properties
   GEMINI_API_KEY=your_key_here
   ```

## Development Workflow

### Branch Naming
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Code refactoring
- `test/` - Test additions

### Commit Messages

Follow conventional commits format:

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting
- `refactor` - Code restructuring
- `test` - Tests
- `chore` - Maintenance

**Examples:**
```
feat(scan): add auto edge detection
fix(ocr): handle Hindi text extraction
docs(readme): update installation steps
```

## Code Style

### Kotlin Style Guide

Follow official [Kotlin Coding Conventions](https://kotlinlang.org/docs/coding-conventions.html).

Key points:
- Use 4 spaces for indentation
- Max line length: 120 characters
- Use meaningful variable names
- Document public APIs with KDoc

### Compose Guidelines

```kotlin
// Good: Descriptive composable names
@Composable
fun DocumentCard(
    document: Document,
    onTap: () -> Unit,
    modifier: Modifier = Modifier
) {
    // Implementation
}

// Good: State hoisting
@Composable
fun SearchScreen(
    query: String,
    onQueryChange: (String) -> Unit,
    results: List<Document>
) {
    // Implementation
}
```

### Architecture Rules

1. **No direct database access from ViewModels**
   - Always use UseCases

2. **No Android dependencies in Domain layer**
   - Keep it pure Kotlin

3. **Single responsibility**
   - One UseCase = One operation

## Pull Request Process

### Before Submitting

1. **Update from upstream**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run checks**
   ```bash
   ./gradlew check
   ./gradlew testDebugUnitTest
   ```

3. **Format code**
   ```bash
   ./gradlew ktlintFormat
   ```

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation
- [ ] Refactoring

## Testing
- [ ] Unit tests added/updated
- [ ] UI tests added/updated
- [ ] Manual testing done

## Screenshots (if UI changes)
[Add screenshots here]

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

### Review Process

1. Automated checks must pass
2. At least one maintainer approval required
3. Address all review comments
4. Squash commits before merge

## Testing

### Unit Tests
```kotlin
@Test
fun `save document should update database`() = runTest {
    val document = Document(id = "1", title = "Test")

    repository.saveDocument(document)

    val saved = repository.getDocument("1")
    assertThat(saved).isEqualTo(document)
}
```

### UI Tests
```kotlin
@Test
fun homeScreen_displaysDocuments() {
    composeTestRule.setContent {
        HomeScreen(documents = testDocuments)
    }

    composeTestRule
        .onNodeWithText("Passport")
        .assertIsDisplayed()
}
```

## Questions?

- Open an issue for bugs or feature requests
- Start a discussion for questions
- Tag maintainers for urgent issues

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- GitHub contributors page

---

Thank you for contributing to Sevak!
