/**
 * Member role value object
 * Defines the roles a user can have in a workspace or channel
 */
export enum MemberRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  MEMBER = 'member',
  GUEST = 'guest',
}

export type MemberRoleValue = `${MemberRole}`;
