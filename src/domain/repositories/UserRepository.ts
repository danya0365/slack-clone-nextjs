import type { User, UserProfile } from "../entities/User";

export interface UserRepository {
  getUserById(userId: string): Promise<User | null>;
  getUsersByIds(userIds: string[]): Promise<User[]>;
  searchUsers(query: string, workspaceId?: string): Promise<User[]>;
  updateUser(userId: string, updates: Partial<User>): Promise<User>;
  getUserProfile(userId: string): Promise<UserProfile | null>;
  updateUserProfile(userId: string, profile: Partial<UserProfile>): Promise<UserProfile>;
}
