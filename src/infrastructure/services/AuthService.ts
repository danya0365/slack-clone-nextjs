import { createClient } from "../supabase/client";
import type { User, UserStatus } from "@/src/domain/entities/User";

export class AuthService {
  private supabase = createClient();

  async signUp(email: string, password: string, displayName: string): Promise<User> {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName,
        },
      },
    });

    if (error) throw error;
    if (!data.user) throw new Error("ไม่สามารถสร้างผู้ใช้ได้");

    return {
      id: data.user.id,
      email: data.user.email!,
      displayName: displayName,
      status: "online" as UserStatus,
      createdAt: new Date(data.user.created_at),
      updatedAt: new Date(),
    };
  }

  async signIn(email: string, password: string): Promise<User> {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    if (!data.user) throw new Error("ไม่สามารถเข้าสู่ระบบได้");

    return {
      id: data.user.id,
      email: data.user.email!,
      displayName: data.user.user_metadata?.display_name || email.split("@")[0],
      status: "online" as UserStatus,
      createdAt: new Date(data.user.created_at),
      updatedAt: new Date(),
    };
  }

  async signOut(): Promise<void> {
    const { error } = await this.supabase.auth.signOut();
    if (error) throw error;
  }

  async getCurrentUser(): Promise<User | null> {
    const { data, error } = await this.supabase.auth.getUser();

    if (error || !data.user) return null;

    return {
      id: data.user.id,
      email: data.user.email!,
      displayName: data.user.user_metadata?.display_name || data.user.email!.split("@")[0],
      status: "online" as UserStatus,
      createdAt: new Date(data.user.created_at),
      updatedAt: new Date(),
    };
  }

  onAuthStateChange(callback: (user: User | null) => void) {
    return this.supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        callback({
          id: session.user.id,
          email: session.user.email!,
          displayName: session.user.user_metadata?.display_name || session.user.email!.split("@")[0],
          status: "online" as UserStatus,
          createdAt: new Date(session.user.created_at),
          updatedAt: new Date(),
        });
      } else {
        callback(null);
      }
    });
  }
}
