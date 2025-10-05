import { Workspace } from '@/src/domain/entities/Workspace';

/**
 * Mock workspaces data
 * 3 example workspaces with different purposes
 */
export const mockWorkspaces: Workspace[] = [
  new Workspace(
    'ws-1',
    'TechCorp Thailand',
    'user-1',
    {
      icon: '🏢',
      description: 'Main workspace for TechCorp Thailand team collaboration',
      memberIds: [
        'user-1',
        'user-2',
        'user-3',
        'user-4',
        'user-5',
        'user-6',
        'user-7',
        'user-8',
        'user-9',
        'user-10',
        'user-11',
        'user-13',
      ],
      channelIds: ['ch-1', 'ch-2', 'ch-3', 'ch-4', 'ch-5'],
      isPublic: false,
      allowGuestAccess: true,
    }
  ),
  new Workspace(
    'ws-2',
    'Design Squad',
    'user-4',
    {
      icon: '🎨',
      description: 'Creative workspace for design team and freelancers',
      memberIds: ['user-1', 'user-2', 'user-4', 'user-5', 'user-7', 'user-11', 'user-14'],
      channelIds: ['ch-6', 'ch-7'],
      isPublic: true,
      allowGuestAccess: true,
    }
  ),
  new Workspace(
    'ws-3',
    'Dev Community',
    'user-10',
    {
      icon: '👨‍💻',
      description: 'Open workspace for developers to share knowledge',
      memberIds: [
        'user-1', // Added for testing
        'user-3',
        'user-5',
        'user-6',
        'user-8',
        'user-9',
        'user-10',
      ],
      channelIds: ['ch-8', 'ch-9'],
      isPublic: true,
      allowGuestAccess: false,
    }
  ),
];

/**
 * Get workspace by ID
 */
export function getWorkspaceById(workspaceId: string): Workspace | undefined {
  return mockWorkspaces.find(ws => ws.id === workspaceId);
}

/**
 * Get workspaces for user
 */
export function getWorkspacesForUser(userId: string): Workspace[] {
  return mockWorkspaces.filter(ws => ws.isMember(userId));
}
