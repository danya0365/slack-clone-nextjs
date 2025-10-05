import { User } from '@/src/domain/entities/User';
import { UserStatus } from '@/src/domain/value-objects/UserStatus';
import { MemberRole } from '@/src/domain/value-objects/MemberRole';

/**
 * Mock users data
 * 15 realistic users with Thai and international names
 */
export const mockUsers: User[] = [
  new User(
    'user-1',
    'Somchai Jaidee',
    'somchai.j@company.com',
    UserStatus.ONLINE,
    MemberRole.OWNER,
    {
      avatar: 'https://i.pravatar.cc/150?img=12',
      title: 'CEO & Founder',
      displayName: 'Somchai',
      statusMessage: '🚀 Building the future',
      timezone: 'Asia/Bangkok',
    }
  ),
  new User(
    'user-2',
    'Sarah Johnson',
    'sarah.j@company.com',
    UserStatus.ONLINE,
    MemberRole.ADMIN,
    {
      avatar: 'https://i.pravatar.cc/150?img=5',
      title: 'Product Manager',
      displayName: 'Sarah',
      statusMessage: '📊 In a meeting',
      timezone: 'America/New_York',
    }
  ),
  new User(
    'user-3',
    'Krit Suwan',
    'krit.s@company.com',
    UserStatus.ONLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=33',
      title: 'Senior Developer',
      displayName: 'Krit',
      statusMessage: '💻 Coding...',
      timezone: 'Asia/Bangkok',
    }
  ),
  new User(
    'user-4',
    'Emily Chen',
    'emily.c@company.com',
    UserStatus.AWAY,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=9',
      title: 'UX Designer',
      displayName: 'Emily',
      statusMessage: '🎨 In design mode',
      timezone: 'Asia/Singapore',
    }
  ),
  new User(
    'user-5',
    'Nattapong Wongchai',
    'nattapong.w@company.com',
    UserStatus.ONLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=14',
      title: 'Frontend Developer',
      displayName: 'Nat',
      statusMessage: '⚛️ React all day',
      timezone: 'Asia/Bangkok',
    }
  ),
  new User(
    'user-6',
    'Michael Brown',
    'michael.b@company.com',
    UserStatus.BUSY,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=52',
      title: 'DevOps Engineer',
      displayName: 'Mike',
      statusMessage: '🔧 Fixing production',
      timezone: 'Europe/London',
    }
  ),
  new User(
    'user-7',
    'Pimchanok Thong',
    'pimchanok.t@company.com',
    UserStatus.ONLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=47',
      title: 'Marketing Manager',
      displayName: 'Pim',
      statusMessage: '📱 Social media time',
      timezone: 'Asia/Bangkok',
    }
  ),
  new User(
    'user-8',
    'David Kim',
    'david.k@company.com',
    UserStatus.OFFLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=59',
      title: 'Data Scientist',
      displayName: 'David',
      statusMessage: '',
      timezone: 'Asia/Seoul',
    }
  ),
  new User(
    'user-9',
    'Siriporn Kaew',
    'siriporn.k@company.com',
    UserStatus.ONLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=38',
      title: 'QA Engineer',
      displayName: 'Siri',
      statusMessage: '🐛 Bug hunting',
      timezone: 'Asia/Bangkok',
    }
  ),
  new User(
    'user-10',
    'James Wilson',
    'james.w@company.com',
    UserStatus.AWAY,
    MemberRole.ADMIN,
    {
      avatar: 'https://i.pravatar.cc/150?img=15',
      title: 'CTO',
      displayName: 'James',
      statusMessage: '☕ Coffee break',
      timezone: 'America/Los_Angeles',
    }
  ),
  new User(
    'user-11',
    'Apinya Sombat',
    'apinya.s@company.com',
    UserStatus.ONLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=29',
      title: 'Content Writer',
      displayName: 'Api',
      statusMessage: '✍️ Writing docs',
      timezone: 'Asia/Bangkok',
    }
  ),
  new User(
    'user-12',
    'Robert Taylor',
    'robert.t@company.com',
    UserStatus.OFFLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=68',
      title: 'Sales Manager',
      displayName: 'Rob',
      statusMessage: '',
      timezone: 'America/Chicago',
    }
  ),
  new User(
    'user-13',
    'Chalisa Porn',
    'chalisa.p@company.com',
    UserStatus.ONLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=45',
      title: 'HR Manager',
      displayName: 'Lisa',
      statusMessage: '🤝 Always here to help',
      timezone: 'Asia/Bangkok',
    }
  ),
  new User(
    'user-14',
    'Alex Rodriguez',
    'alex.r@company.com',
    UserStatus.ONLINE,
    MemberRole.GUEST,
    {
      avatar: 'https://i.pravatar.cc/150?img=67',
      title: 'Consultant',
      displayName: 'Alex',
      statusMessage: '👋 Guest user',
      timezone: 'Europe/Madrid',
    }
  ),
  new User(
    'user-15',
    'Slackbot',
    'slackbot@company.com',
    UserStatus.ONLINE,
    MemberRole.MEMBER,
    {
      avatar: 'https://i.pravatar.cc/150?img=70',
      title: 'Bot',
      displayName: 'Slackbot',
      statusMessage: '🤖 Here to help!',
      timezone: 'UTC',
      isBot: true,
    }
  ),
];

/**
 * Get user by ID
 */
export function getUserById(userId: string): User | undefined {
  return mockUsers.find(user => user.id === userId);
}

/**
 * Get users by IDs
 */
export function getUsersByIds(userIds: string[]): User[] {
  return mockUsers.filter(user => userIds.includes(user.id));
}

/**
 * Get online users
 */
export function getOnlineUsers(): User[] {
  return mockUsers.filter(user => user.status === UserStatus.ONLINE);
}
