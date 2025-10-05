# 🌙 Dark Mode Implementation

Complete guide for Dark Mode in Slack Clone

---

## ✅ Features

### **1. Theme Options**
- ☀️ **Light Mode** - Default bright theme
- 🌙 **Dark Mode** - Dark color palette
- 🖥️ **System** - Follow OS preference

### **2. User Experience**
- 🔄 Instant theme switching
- 💾 Persistent preference (localStorage)
- 🎨 Smooth color transitions
- 📱 Mobile & desktop support

### **3. System Integration**
- 🖥️ Auto-detect OS theme preference
- 🔁 Real-time updates when OS theme changes
- ⚡ No flash of unstyled content (FOUC)

---

## 🏗️ Architecture

### **ThemeContext**
**File:** `src/presentation/contexts/ThemeContext.tsx`

```tsx
type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;              // User selected theme
  actualTheme: "light" | "dark";  // Resolved theme
  setTheme: (theme: Theme) => void;
}
```

**Key Features:**
- Context API for global state
- localStorage persistence
- System preference detection
- Media query listener

### **ThemeToggle Component**
**File:** `src/presentation/components/molecules/ThemeToggle.tsx`

**Features:**
- Dropdown menu with 3 options
- Icon changes based on selected theme
- Click outside to close
- Visual checkmark for active theme

---

## 🎨 Color Palette

### **Light Mode**
```css
Background:     bg-gray-100
Cards:          bg-white
Text:           text-gray-900
Borders:        border-gray-200
Sidebar:        bg-purple-900
```

### **Dark Mode**
```css
Background:     dark:bg-gray-900
Cards:          dark:bg-gray-800
Text:           dark:text-white
Borders:        dark:border-gray-700
Sidebar:        dark:bg-gray-800
```

---

## 🔧 Implementation

### **1. Setup ThemeProvider**

**app/layout.tsx:**
```tsx
import { ThemeProvider } from "@/src/presentation/contexts/ThemeContext";

export default function RootLayout({ children }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

**Key points:**
- `suppressHydrationWarning` prevents hydration mismatch
- Wrap entire app with ThemeProvider

---

### **2. Add Theme Toggle**

**RealtimeChatLayout.tsx:**
```tsx
import { ThemeToggle } from "@/src/presentation/components/molecules/ThemeToggle";

// In header actions
<ThemeToggle />
```

---

### **3. Add Dark Mode Classes**

Use Tailwind's `dark:` prefix:

```tsx
// Background
className="bg-white dark:bg-gray-800"

// Text
className="text-gray-900 dark:text-white"

// Borders
className="border-gray-200 dark:border-gray-700"

// Hover states
className="hover:bg-gray-100 dark:hover:bg-gray-700"

// Focus states
className="focus:ring-blue-500 dark:focus:ring-blue-400"
```

---

## 📦 Components with Dark Mode

### ✅ **Completed**

**Layout:**
- ✅ RealtimeChatLayout
- ✅ Sidebar
- ✅ Desktop Header
- ✅ Mobile Header

**Messages:**
- ✅ MessageInput
- ✅ Message textarea
- ✅ Send button
- ✅ Helper text

**UI Components:**
- ✅ ThemeToggle dropdown
- ✅ Search button
- ✅ Settings button
- ✅ Empty states

---

## 🎯 Usage Examples

### **Using useTheme Hook**

```tsx
import { useTheme } from "@/src/presentation/contexts/ThemeContext";

function MyComponent() {
  const { theme, actualTheme, setTheme } = useTheme();

  return (
    <div>
      <p>Selected: {theme}</p>
      <p>Active: {actualTheme}</p>
      
      <button onClick={() => setTheme("dark")}>
        Dark Mode
      </button>
    </div>
  );
}
```

---

### **Conditional Rendering**

```tsx
import { useTheme } from "@/src/presentation/contexts/ThemeContext";

function Logo() {
  const { actualTheme } = useTheme();

  return (
    <img 
      src={actualTheme === "dark" ? "/logo-dark.png" : "/logo-light.png"}
      alt="Logo"
    />
  );
}
```

---

### **CSS Classes**

```tsx
// Simple dark mode
<div className="bg-white dark:bg-gray-800">

// Multiple states
<button className="
  bg-blue-500 hover:bg-blue-600 
  dark:bg-blue-600 dark:hover:bg-blue-700
">

// Text colors
<p className="text-gray-700 dark:text-gray-300">

// Borders
<div className="border border-gray-300 dark:border-gray-600">
```

---

## 🧪 Testing

### **Manual Testing Checklist**

**Theme Switching:**
- [ ] Light → Dark → System works
- [ ] Theme persists after reload
- [ ] No flash of unstyled content
- [ ] Dropdown closes after selection

**Visual Testing:**
- [ ] All text readable in both modes
- [ ] Proper contrast ratios
- [ ] Icons visible in both modes
- [ ] Borders and dividers visible
- [ ] Hover states work correctly
- [ ] Focus states visible

**System Integration:**
- [ ] Follows OS theme on first load (system mode)
- [ ] Updates when OS theme changes
- [ ] Works on all browsers

---

## 🎨 Design Guidelines

### **Contrast Ratios**
- Text: Minimum 4.5:1
- Large text: Minimum 3:1
- UI components: Minimum 3:1

### **Color Semantics**
```css
/* Success */
light: green-600
dark:  green-400

/* Error */
light: red-600
dark:  red-400

/* Warning */
light: yellow-600
dark:  yellow-400

/* Info */
light: blue-600
dark:  blue-400
```

---

## 🐛 Troubleshooting

### **Issue: Flash of unstyled content**
**Solution:** Add `suppressHydrationWarning` to `<html>` tag

### **Issue: Theme doesn't persist**
**Solution:** Check localStorage permissions

### **Issue: System theme not detected**
**Solution:** Verify media query support in browser

### **Issue: Colors look wrong**
**Solution:** Ensure Tailwind's dark mode is configured

---

## 📱 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 76+ | ✅ Full |
| Firefox | 67+ | ✅ Full |
| Safari | 12.1+ | ✅ Full |
| Edge | 79+ | ✅ Full |

**Required Features:**
- CSS `prefers-color-scheme` media query
- localStorage API
- matchMedia API

---

## 🚀 Performance

### **Optimization Tips**

1. **Use CSS Variables** (if needed):
```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #000000;
}

.dark {
  --bg-primary: #1a1a1a;
  --text-primary: #ffffff;
}
```

2. **Minimize JavaScript**:
   - Theme logic runs once on mount
   - No re-renders on theme change (CSS only)

3. **Lazy Load Theme Assets**:
```tsx
const DarkModeImage = lazy(() => import('./DarkModeImage'));
```

---

## 🎯 Best Practices

1. **Always test both themes** during development
2. **Use semantic color names** (not "light" or "dark")
3. **Provide sufficient contrast** in both modes
4. **Respect user preference** (system theme)
5. **Make toggle easily accessible**
6. **Persist theme choice** across sessions
7. **Handle loading states** to prevent flashing

---

## 📚 Resources

- [Tailwind CSS Dark Mode](https://tailwindcss.com/docs/dark-mode)
- [prefers-color-scheme MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
- [WCAG Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)

---

**Last Updated:** 2025-10-04  
**Status:** ✅ Complete  
**Progress:** 100%
