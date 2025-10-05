# 📱 Mobile Responsive Design

Complete guide for mobile responsive features in Slack Clone

---

## ✅ Implemented Features

### **1. Mobile Header Component**

**File:** `/src/presentation/components/molecules/MobileHeader.tsx`

**Features:**
- Hamburger menu button
- Title and subtitle display
- Search button
- Back button support
- Only visible on mobile (`lg:hidden`)

**Usage:**
```tsx
<MobileHeader
  title="Channel Name"
  subtitle="Channel Description"
  onMenuClick={toggleSidebar}
  onSearchClick={() => setIsSearchOpen(true)}
/>
```

---

### **2. Responsive Sidebar**

**Features:**
- **Mobile:** Slide-in/out with overlay backdrop
- **Desktop:** Always visible, fixed width (256px)
- **Transition:** Smooth slide animation (300ms)
- **Z-index:** Proper layering (sidebar z-50, overlay z-40)

**CSS Classes:**
```tsx
// Overlay (mobile only)
className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"

// Sidebar
className="fixed lg:static inset-y-0 left-0 z-50 w-64 
  ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
  transition-transform duration-300 lg:translate-x-0"
```

---

### **3. Responsive Layout**

**Main Container:**
```tsx
<div className="flex h-screen bg-gray-100 overflow-hidden">
```

**Main Content:**
```tsx
<main className="flex-1 flex flex-col lg:ml-0 w-full">
```

**Key Points:**
- Full height (`h-screen`)
- Flex layout
- Prevents overflow
- Mobile-first approach

---

### **4. Responsive Message Input**

**Features:**
- Compact padding on mobile (`p-2 sm:p-4`)
- Smaller gaps (`gap-1 sm:gap-2`)
- Responsive text size (`text-sm sm:text-base`)
- Icon-only send button on mobile
- Helper text hidden on mobile
- Auto-resize textarea

**Mobile Optimizations:**
```tsx
// Button labels
<span className="hidden sm:inline">ส่ง</span>
<span className="sm:hidden">📤</span>

// Helper text
<div className="hidden sm:block text-xs text-gray-500">
  Keyboard shortcuts...
</div>
```

---

### **5. Responsive Typography**

**Font Sizes:**
- Mobile: `text-sm` (14px)
- Desktop: `text-base` (16px)

**Padding:**
- Mobile: `px-3 py-2`
- Desktop: `px-4 py-2` or `px-6 py-2`

---

## 🎨 Breakpoints

Using **Tailwind CSS** default breakpoints:

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| `sm` | 640px | Small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops (main breakpoint) |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

**Primary breakpoint:** `lg` (1024px)
- Below 1024px: Mobile layout
- Above 1024px: Desktop layout

---

## 📐 Layout Structure

```
┌─────────────────────────────────────┐
│  Mobile Header (< lg)               │
│  [☰] Title            [🔍]          │
├─────────────────────────────────────┤
│                                     │
│  Messages Area                      │
│  (Full width)                       │
│                                     │
├─────────────────────────────────────┤
│  Message Input                      │
│  [📎][Text input...][📤]            │
└─────────────────────────────────────┘

Desktop (>= lg):
┌───────┬─────────────────────────────┐
│       │  Desktop Header             │
│ Side  │  [☰] Title [Actions]        │
│ bar   ├─────────────────────────────┤
│       │                             │
│ 256px │  Messages Area              │
│       │                             │
│       ├─────────────────────────────┤
│       │  Message Input              │
│       │  [📎] Text input... [Send]  │
└───────┴─────────────────────────────┘
```

---

## 🎯 Mobile Interactions

### **Sidebar Toggle**
1. Click hamburger menu → Sidebar slides in
2. Click overlay → Sidebar slides out
3. Desktop: Sidebar always visible

### **Touch-friendly Targets**
- Minimum tap target: 44x44px
- Adequate spacing between buttons
- No hover-only interactions

### **Text Input**
- Auto-focus on desktop
- No auto-focus on mobile (prevents keyboard popup)
- Proper viewport scaling

---

## 🧪 Testing Checklist

### **Mobile (< 1024px)**
- [ ] Sidebar slides in/out smoothly
- [ ] Overlay appears/disappears
- [ ] Mobile header shows correctly
- [ ] Desktop header hidden
- [ ] Message input compact
- [ ] Send button shows icon only
- [ ] Helper text hidden
- [ ] Touch targets large enough

### **Desktop (>= 1024px)**
- [ ] Sidebar always visible
- [ ] No overlay
- [ ] Mobile header hidden
- [ ] Desktop header shows
- [ ] Message input full size
- [ ] Send button shows text
- [ ] Helper text visible
- [ ] Hover states work

### **Transitions**
- [ ] Sidebar animation smooth (300ms)
- [ ] No layout shift
- [ ] No flickering
- [ ] Proper z-index layering

---

## 🎨 CSS Classes Reference

### **Responsive Display**
```css
hidden sm:block      /* Hide on mobile, show on tablet+ */
block lg:hidden      /* Show on mobile, hide on desktop */
hidden lg:flex       /* Hide on mobile, flex on desktop */
```

### **Responsive Sizing**
```css
w-full sm:w-64       /* Full width mobile, 256px tablet+ */
px-2 sm:px-4         /* 8px mobile, 16px tablet+ */
text-sm sm:text-base /* 14px mobile, 16px tablet+ */
gap-1 sm:gap-2       /* 4px mobile, 8px tablet+ */
```

### **Responsive Layout**
```css
flex-col lg:flex-row           /* Vertical mobile, horizontal desktop */
fixed lg:static                /* Fixed mobile, static desktop */
inset-y-0 left-0              /* Full height, left edge */
translate-x-0 -translate-x-full /* Slide in/out */
```

---

## 🚀 Performance Tips

1. **Use `will-change` for animations:**
   ```css
   will-change: transform;
   ```

2. **Optimize images:**
   - Use WebP format
   - Lazy load offscreen images
   - Proper sizing

3. **Minimize reflows:**
   - Use `transform` instead of `left/right`
   - Batch DOM updates
   - Use CSS containment

4. **Touch optimization:**
   - `touch-action: manipulation`
   - Disable double-tap zoom where needed
   - Fast click (no 300ms delay)

---

## 📱 Device Testing

### **Tested Devices**
- iPhone SE (375x667)
- iPhone 12 Pro (390x844)
- iPad (768x1024)
- Desktop (1920x1080)

### **Browsers**
- Chrome (mobile & desktop)
- Safari (iOS & macOS)
- Firefox
- Edge

---

## 🐛 Known Issues & Solutions

### **Issue: Sidebar doesn't close on mobile**
**Solution:** Check z-index and overlay click handler

### **Issue: Layout shift when sidebar opens**
**Solution:** Use `overflow-hidden` on parent container

### **Issue: Input focused causes zoom on iOS**
**Solution:** Set `font-size` >= 16px

### **Issue: Sticky header not working**
**Solution:** Ensure proper z-index and parent layout

---

## 📚 Resources

- [Tailwind CSS Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Mobile-First CSS](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Responsive/Mobile_first)
- [Touch Events](https://developer.mozilla.org/en-US/docs/Web/API/Touch_events)

---

**Last Updated:** 2025-10-04  
**Status:** ✅ Complete  
**Progress:** 100%
