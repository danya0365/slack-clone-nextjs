export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  status: UserStatus;
  statusText?: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserStatus {
  ONLINE = "online",
  AWAY = "away",
  DO_NOT_DISTURB = "do_not_disturb",
  OFFLINE = "offline",
}

export interface UserProfile extends User {
  phoneNumber?: string;
  timezone?: string;
  title?: string;
}
