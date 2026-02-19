# Sevak Design System

## Brand Identity

### App Name
- **English:** Sevak
- **Hindi:** सेवक
- **Tagline:** "Aapke Documents Ka Digital Sevak"

### Logo Concept
- Modern, clean design
- Represents document + AI
- Purple gradient (primary brand color)

## Color Palette

### Primary Colors (Dark Theme - Default)

```kotlin
object SevakColors {
    // Accent Gradient
    val Accent1 = Color(0xFF6C5CE7)  // Purple
    val Accent2 = Color(0xFFA855F7)  // Violet
    val Accent3 = Color(0xFFEC4899)  // Pink
    val Accent4 = Color(0xFFF43F5E)  // Rose

    // Background
    val BgPrimary = Color(0xFF000000)    // True Black
    val BgSecondary = Color(0xFF0A0A0A)
    val BgCard = Color(0xFF1A1A1A)
    val BgElevated = Color(0xFF242424)

    // Text
    val TextPrimary = Color(0xFFFFFFFF)
    val TextSecondary = Color(0xB3FFFFFF)  // 70% white
    val TextTertiary = Color(0x66FFFFFF)   // 40% white

    // Status
    val Success = Color(0xFF22C55E)
    val Warning = Color(0xFFFACC15)
    val Danger = Color(0xFFEF4444)
    val Info = Color(0xFF3B82F6)
}
```

### Light Theme Colors

```kotlin
object SevakColorsLight {
    val BgPrimary = Color(0xFFFFFFFF)
    val BgSecondary = Color(0xFFFAFAFA)
    val BgCard = Color(0xFFFFFFFF)

    val TextPrimary = Color(0xFF0A0A0A)
    val TextSecondary = Color(0xB30A0A0A)
}
```

## Typography

### Font Family
- **Primary:** SF Pro Display (iOS) / Roboto (Android)
- **Monospace:** SF Mono / Roboto Mono

### Type Scale

| Style | Size | Weight | Usage |
|-------|------|--------|-------|
| Display | 32sp | Bold | Hero sections |
| H1 | 24sp | Bold | Page titles |
| H2 | 20sp | SemiBold | Section titles |
| H3 | 18sp | SemiBold | Card titles |
| Body | 16sp | Regular | Main content |
| Body Small | 14sp | Regular | Secondary text |
| Caption | 12sp | Medium | Labels, badges |
| Overline | 10sp | Bold | Section headers |

## Spacing System

```kotlin
object Spacing {
    val XS = 4.dp
    val SM = 8.dp
    val MD = 16.dp
    val LG = 24.dp
    val XL = 32.dp
    val XXL = 48.dp
}
```

## Border Radius

```kotlin
object Radius {
    val SM = 8.dp
    val MD = 12.dp
    val LG = 16.dp
    val XL = 24.dp
    val Full = 9999.dp
}
```

## Component Styles

### Buttons

#### Primary Button
```
Background: Gradient (Accent1 → Accent2 → Accent3)
Text: White
Border Radius: 12dp
Padding: 14dp vertical, 24dp horizontal
Shadow: Glow effect (purple)
```

#### Secondary Button
```
Background: Glass effect (rgba 255,255,255,0.03)
Border: 1px solid rgba(255,255,255,0.08)
Text: Primary text color
```

### Cards

```
Background: BgCard (#1A1A1A dark)
Border: 1px solid rgba(255,255,255,0.08)
Border Radius: 24dp
Shadow: 0 8px 32px rgba(0,0,0,0.6)
Top Accent: 1px gradient line
```

### Input Fields

```
Background: BgCard
Border: 1px solid glass border
Border Radius: 12dp
Padding: 14dp
Focus: Purple border + glow
```

### Document Item

```
Layout: Horizontal flex
Thumbnail: 52dp x 52dp rounded square
Left Accent: 3px gradient line (on hover)
Hover: Translate X + glow
```

## Iconography

### Icon Style
- Emoji-based for MVP (quick development)
- Replace with custom SVG icons later
- Size: 24dp standard, 20dp small, 32dp large

### Category Icons

| Category | Emoji | Future Icon |
|----------|-------|-------------|
| Identity | 🪪 | Custom |
| Insurance | 🛡️ | Custom |
| Tax | 📊 | Custom |
| Medical | 🏥 | Custom |
| Education | 🎓 | Custom |
| Financial | 💰 | Custom |
| Legal | ⚖️ | Custom |
| Property | 🏠 | Custom |
| Vehicle | 🚗 | Custom |
| Other | 📄 | Custom |

## Animations

### Transitions
- **Fast:** 150ms ease-out
- **Normal:** 300ms ease-out
- **Slow:** 500ms ease-out
- **Bounce:** 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)

### Micro-interactions
- Button press: Scale down to 0.98
- Card hover: Translate Y -4dp
- List item: Translate X +8dp
- Toggle: 26dp slide with bounce

### Loading States
- Skeleton shimmer effect
- Pulsing dots for AI processing
- Spinner for quick loads

## Glassmorphism

```kotlin
// Glass Effect Modifier
fun Modifier.glassEffect() = this
    .background(Color(0x08FFFFFF))
    .border(1.dp, Color(0x14FFFFFF), RoundedCornerShape(16.dp))
    .blur(20.dp)  // backdrop-filter equivalent
```

## Dark/Light Theme Toggle

- Default: Dark theme
- Toggle: Sun/Moon icon in header
- Persist: DataStore preference
- Transition: Smooth color animation

## Accessibility

- Minimum touch target: 48dp
- Color contrast: WCAG AA compliant
- Content descriptions for all interactive elements
- Support for TalkBack

## Responsive Considerations

- Max width: 480dp (mobile phone)
- Edge padding: 16dp
- Safe area support for notches
- Bottom nav height: ~90dp with safe area
