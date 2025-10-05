"use client";

import { io, Socket } from "socket.io-client";
import type { Message } from "@/src/domain/entities/Message";

export class SocketService {
  private socket: Socket | null = null;
  private url: string;

  constructor(url: string = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001") {
    this.url = url;
  }

  connect(userId: string, workspaceId: string): void {
    if (this.socket?.connected) return;

    this.socket = io(this.url, {
      auth: {
        userId,
        workspaceId,
      },
      transports: ["websocket", "polling"],
    });

    this.socket.on("connect", () => {
      console.log("✅ Connected to Socket.io server");
    });

    this.socket.on("disconnect", () => {
      console.log("❌ Disconnected from Socket.io server");
    });

    this.socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Join a channel
  joinChannel(channelId: string): void {
    this.socket?.emit("join_channel", { channelId });
  }

  // Leave a channel
  leaveChannel(channelId: string): void {
    this.socket?.emit("leave_channel", { channelId });
  }

  // Send a message
  sendMessage(message: Message): void {
    this.socket?.emit("send_message", message);
  }

  // Listen for new messages
  onMessage(callback: (message: Message) => void): void {
    this.socket?.on("new_message", callback);
  }

  // Listen for message updates
  onMessageUpdate(callback: (message: Message) => void): void {
    this.socket?.on("message_updated", callback);
  }

  // Listen for message deletions
  onMessageDelete(callback: (messageId: string) => void): void {
    this.socket?.on("message_deleted", callback);
  }

  // Typing indicator
  startTyping(channelId: string, userId: string): void {
    this.socket?.emit("typing_start", { channelId, userId });
  }

  stopTyping(channelId: string, userId: string): void {
    this.socket?.emit("typing_stop", { channelId, userId });
  }

  onUserTyping(callback: (data: { channelId: string; userId: string; displayName: string }) => void): void {
    this.socket?.on("user_typing", callback);
  }

  onUserStoppedTyping(callback: (data: { channelId: string; userId: string }) => void): void {
    this.socket?.on("user_stopped_typing", callback);
  }

  // User presence
  updateUserStatus(status: string): void {
    this.socket?.emit("update_status", { status });
  }

  onUserStatusChange(callback: (data: { userId: string; status: string }) => void): void {
    this.socket?.on("user_status_changed", callback);
  }

  // Remove all listeners
  removeAllListeners(): void {
    this.socket?.removeAllListeners();
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

// Singleton instance
let socketService: SocketService | null = null;

export function getSocketService(): SocketService {
  if (!socketService) {
    socketService = new SocketService();
  }
  return socketService;
}
