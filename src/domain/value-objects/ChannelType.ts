/**
 * Channel type value object
 * Defines the different types of channels
 */
export enum ChannelType {
  PUBLIC = 'public',
  PRIVATE = 'private',
  DIRECT = 'direct',
}

export type ChannelTypeValue = `${ChannelType}`;
