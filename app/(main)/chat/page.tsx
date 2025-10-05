import { RealtimeChatLayout } from "@/src/presentation/components/templates/RealtimeChatLayout";

/**
 * Chat Page - หน้าแชทหลักที่มี real-time features ครบถ้วน
 * 
 * Features:
 * - ✉️ Real-time messages (INSERT, UPDATE, DELETE)
 * - 📢 Real-time channels
 * - 💬 Real-time conversations
 * - 👤 Online presence
 * - ⌨️ Typing indicators
 * - 🎨 Modern UI with Tailwind CSS
 */
export default function ChatPage() {
  return <RealtimeChatLayout />;
}
