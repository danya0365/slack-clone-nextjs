/**
 * User status value object
 * Defines the online/presence status of users
 */
export enum UserStatus {
  ONLINE = 'online',
  AWAY = 'away',
  BUSY = 'busy',
  OFFLINE = 'offline',
}

export type UserStatusValue = `${UserStatus}`;
