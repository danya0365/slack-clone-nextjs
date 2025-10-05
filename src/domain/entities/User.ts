import { BaseEntity } from './base.entity';
import { UserStatus, UserStatusValue } from '../value-objects/UserStatus';
import { MemberRole, MemberRoleValue } from '../value-objects/MemberRole';

/**
 * User entity
 * Represents a user in the application
 */
export class User extends BaseEntity {
  name: string;
  email: string;
  avatar?: string;
  status: UserStatusValue;
  statusMessage?: string;
  role: MemberRoleValue;
  timezone?: string;
  phoneNumber?: string;
  title?: string;
  displayName?: string;
  isBot: boolean;

  constructor(
    id: string,
    name: string,
    email: string,
    status: UserStatusValue = UserStatus.OFFLINE,
    role: MemberRoleValue = MemberRole.MEMBER,
    options?: {
      avatar?: string;
      statusMessage?: string;
      timezone?: string;
      phoneNumber?: string;
      title?: string;
      displayName?: string;
      isBot?: boolean;
    }
  ) {
    super(id);
    this.name = name;
    this.email = email;
    this.status = status;
    this.role = role;
    this.avatar = options?.avatar;
    this.statusMessage = options?.statusMessage;
    this.timezone = options?.timezone;
    this.phoneNumber = options?.phoneNumber;
    this.title = options?.title;
    this.displayName = options?.displayName || name;
    this.isBot = options?.isBot || false;
  }

  /**
   * Check if user is online
   */
  isOnline(): boolean {
    return this.status === UserStatus.ONLINE;
  }

  /**
   * Check if user is available
   */
  isAvailable(): boolean {
    return this.status === UserStatus.ONLINE || this.status === UserStatus.AWAY;
  }

  /**
   * Set user status
   */
  setStatus(status: UserStatusValue, message?: string): void {
    this.status = status;
    if (message !== undefined) {
      this.statusMessage = message;
    }
    this.updatedAt = new Date();
  }
}
