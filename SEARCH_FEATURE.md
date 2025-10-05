# 🔍 Search Feature Documentation

**สถานะ:** ✅ เสร็จสมบูรณ์  
**เวอร์ชัน:** 1.0  
**วันที่:** 2025-10-03

---

## 📋 Overview

ระบบค้นหาแบบครบวงจรสำหรับ Slack Clone ที่สามารถค้นหาข้อความ, channels, และผู้ใช้ได้แบบ real-time พร้อม filtering และ relevance scoring

---

## ✨ Features

### 🎯 Core Features
- ✅ **Global Search** - ค้นหาข้ามทุก entity (messages, channels, users)
- ✅ **Type-specific Search** - ค้นหาแบบแยกประเภท
- ✅ **Keyboard Shortcut** - กด `Cmd/Ctrl + K` เพื่อเปิดค้นหา
- ✅ **Debounced Input** - ลดการโหลดด้วย debounce 300ms
- ✅ **Relevance Scoring** - จัดเรียงผลลัพธ์ตามความเกี่ยวข้อง

### 🎨 UI Features
- ✅ **Search Modal** - Modal แบบ full-featured
- ✅ **Filter Tabs** - แท็บกรองแยกประเภท (All, Messages, Channels, Users)
- ✅ **Result Highlighting** - แสดง highlight ในผลลัพธ์
- ✅ **Loading States** - แสดงสถานะการโหลด
- ✅ **Empty States** - แสดงสถานะเมื่อไม่มีผลลัพธ์
- ✅ **Keyboard Navigation** - ESC เพื่อปิด modal

### 🔧 Advanced Features
- ✅ **Filter by Date** - กรองตามช่วงเวลา
- ✅ **Filter by Sender** - กรองตามผู้ส่ง
- ✅ **Filter by Channel** - กรองตาม channel
- ✅ **Workspace Scoping** - ค้นหาภายใน workspace ปัจจุบัน
- ✅ **Pagination Support** - รองรับการโหลดเพิ่มเติม

---

## 🏗️ Architecture

### Domain Layer
```
src/domain/entities/Search.ts
├── SearchType enum (all, messages, channels, users)
├── SearchFilter interface
├── SearchResultItem interface
├── SearchResults interface
└── SearchQuery interface
```

### Infrastructure Layer
```
src/infrastructure/services/SearchService.ts
├── search() - ค้นหาทั่วไป
├── searchMessages() - ค้นหาข้อความ
├── searchChannels() - ค้นหา channels
├── searchUsers() - ค้นหาผู้ใช้
├── calculateRelevance() - คำนวณคะแนนความเกี่ยวข้อง
└── getHighlights() - สร้าง text highlights
```

### Presentation Layer

**Hooks:**
```
src/presentation/hooks/useSearch.ts
├── search() - ค้นหาทั่วไป
├── searchMessages() - ค้นหาเฉพาะข้อความ
├── searchChannels() - ค้นหาเฉพาะ channels
├── searchUsers() - ค้นหาเฉพาะผู้ใช้
├── clearSearch() - ล้างผลลัพธ์
└── loadMore() - โหลดผลลัพธ์เพิ่มเติม
```

**Components:**
```
src/presentation/components/
├── organisms/SearchModal.tsx - Modal หลัก
└── molecules/SearchResultItem.tsx - แสดงผลลัพธ์แต่ละรายการ
```

---

## 🚀 Usage

### Basic Usage

```tsx
import { SearchModal } from "@/src/presentation/components/organisms/SearchModal";
import { useState } from "react";

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  return (
    <>
      <button onClick={() => setIsSearchOpen(true)}>
        Search
      </button>
      
      <SearchModal 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
```

### Using the Hook Directly

```tsx
import { useSearch } from "@/src/presentation/hooks/useSearch";

function MyComponent() {
  const { 
    results, 
    isSearching, 
    search,
    searchMessages 
  } = useSearch();
  
  // ค้นหาทั่วไป
  const handleSearch = async (query: string) => {
    await search(query);
  };
  
  // ค้นหาเฉพาะข้อความ
  const handleSearchMessages = async (query: string) => {
    await searchMessages(query, channelId);
  };
  
  return (
    <div>
      {results.items.map(item => (
        <div key={item.id}>{item.data.content}</div>
      ))}
    </div>
  );
}
```

### Keyboard Shortcut

Integrated in `RealtimeChatLayout.tsx`:

```tsx
// Keyboard shortcut Cmd/Ctrl + K
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setIsSearchOpen(true);
    }
  };
  
  document.addEventListener("keydown", handleKeyDown);
  return () => document.removeEventListener("keydown", handleKeyDown);
}, []);
```

---

## 📊 Search Algorithm

### Relevance Scoring

```typescript
calculateRelevance(query: string, text: string): number {
  // Exact match = 100 points
  if (text === query) return 100;
  
  // Starts with = 80 points
  if (text.startsWith(query)) return 80;
  
  // Contains whole query = 60 points
  if (text.includes(query)) return 60;
  
  // Partial word match = 0-40 points
  const matchingWords = queryWords.filter(word => text.includes(word));
  return (matchingWords.length / queryWords.length) * 40;
}
```

### Highlighting

```typescript
getHighlights(query: string, text: string): string[] {
  const index = text.indexOf(query);
  const start = Math.max(0, index - 20);
  const end = Math.min(text.length, index + query.length + 20);
  const highlight = text.substring(start, end);
  
  return [
    (start > 0 ? "..." : "") + 
    highlight + 
    (end < text.length ? "..." : "")
  ];
}
```

---

## 🎨 UI Components

### SearchModal

**Props:**
- `isOpen: boolean` - เปิด/ปิด modal
- `onClose: () => void` - Callback เมื่อปิด modal

**Features:**
- Auto-focus input field เมื่อเปิด
- Debounced search (300ms)
- Filter tabs (All, Messages, Channels, Users)
- Loading indicator
- Empty states
- ESC key support
- Keyboard shortcut tooltip

### SearchResultItem

**Props:**
- `result: SearchResult` - ข้อมูลผลลัพธ์
- `onClick?: () => void` - Callback เมื่อคลิก

**Display:**
- **Messages:** แสดงเนื้อหาข้อความ + timestamp
- **Channels:** แสดงชื่อ channel + description + private badge
- **Users:** แสดง avatar + display name + email

---

## 🔧 Configuration

### Search Limits

```typescript
// Default limits
const DEFAULT_LIMIT = 20;
const DEFAULT_OFFSET = 0;

// Debounce time
const DEBOUNCE_MS = 300;

// Highlight context
const HIGHLIGHT_CONTEXT = 20; // characters before/after match
```

### Supabase Queries

**Messages:**
```sql
SELECT * FROM messages
WHERE content ILIKE '%query%'
  AND is_deleted = false
  AND channel_id = ?
ORDER BY created_at DESC
LIMIT 20;
```

**Channels:**
```sql
SELECT * FROM channels
WHERE (name ILIKE '%query%' OR description ILIKE '%query%')
  AND workspace_id = ?
ORDER BY created_at DESC
LIMIT 20;
```

**Users:**
```sql
SELECT * FROM profiles
WHERE (display_name ILIKE '%query%' OR email ILIKE '%query%')
ORDER BY display_name ASC
LIMIT 20;
```

---

## 📝 Type Definitions

```typescript
export enum SearchType {
  ALL = "all",
  MESSAGES = "messages",
  CHANNELS = "channels",
  USERS = "users",
}

export interface SearchFilter {
  type: SearchType;
  workspaceId?: string;
  channelId?: string;
  dateFrom?: Date;
  dateTo?: Date;
  senderId?: string;
}

export interface SearchResultItem {
  id: string;
  type: SearchType;
  relevance: number;
  data: Message | Channel | User;
  highlights?: string[];
}

export interface SearchResults {
  items: SearchResultItem[];
  total: number;
  hasMore: boolean;
}

export interface SearchQuery {
  query: string;
  filter?: SearchFilter;
  limit?: number;
  offset?: number;
}
```

---

## 🧪 Testing

### Test Cases

**Search Messages:**
```typescript
test("should search messages by content", async () => {
  const results = await searchService.search({
    query: "hello",
    filter: { type: "messages" }
  });
  
  expect(results.items.length).toBeGreaterThan(0);
  expect(results.items[0].type).toBe("messages");
});
```

**Relevance Scoring:**
```typescript
test("exact match should score 100", () => {
  const score = calculateRelevance("hello", "hello");
  expect(score).toBe(100);
});

test("starts with should score 80", () => {
  const score = calculateRelevance("hel", "hello world");
  expect(score).toBe(80);
});
```

---

## 🚀 Future Enhancements

### Planned Features
- [ ] Search history
- [ ] Search suggestions/autocomplete
- [ ] Advanced filters UI
- [ ] Search within files
- [ ] Full-text search with PostgreSQL
- [ ] Search analytics
- [ ] Saved searches
- [ ] Search keyboard navigation (arrow keys)
- [ ] Search result preview

### Performance Optimizations
- [ ] Implement caching
- [ ] Add search result virtualization
- [ ] Optimize database indices
- [ ] Add search result prefetching
- [ ] Implement search worker thread

---

## 📚 Related Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - โครงสร้างโปรเจค
- [CHECKLIST.md](./CHECKLIST.md) - รายการฟีเจอร์ทั้งหมด
- [README.md](./README.md) - ภาพรวมโปรเจค

---

## 👥 Contributors

- **Marosdee Uma** - Initial implementation

---

**Last Updated:** 2025-10-03  
**Status:** ✅ Production Ready
