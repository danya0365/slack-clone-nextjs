# Architecture Documentation

## Clean Architecture Overview

โปรเจคนี้ใช้หลักการ Clean Architecture เพื่อแยก Business Logic ออกจาก Framework และ Infrastructure

### Layers

```
Presentation Layer (UI Components, Pages, Presenters)
         ↓
Domain Layer (Entities, Repository Interfaces)
         ↓
Infrastructure Layer (API, Supabase, Socket.io Services)
```

## Domain Layer

### Entities
Business objects ที่มี identity และ lifecycle

- User - ผู้ใช้งาน
- Workspace - พื้นที่ทำงาน
- Channel - ช่องสนทนา
- Message - ข้อความ
- Conversation - การสนทนาส่วนตัว

### Repository Interfaces
กำหนด contract สำหรับการเข้าถึงข้อมูล

## Infrastructure Layer

### API Services
- WorkspaceApiService - API สำหรับ Workspace
- ChannelApiService - API สำหรับ Channel
- MessageApiService - API สำหรับ Message

### External Services

#### AuthService
จัดการ Authentication ผ่าน Supabase

#### SocketService
จัดการ Real-time communication ผ่าน Socket.io

## Presentation Layer

### Atomic Design Structure

- atoms - Basic building blocks
- molecules - Simple combinations
- organisms - Complex UI components
- templates - Page layouts

### State Management
ใช้ Zustand พร้อม persistence ด้วย localforage
