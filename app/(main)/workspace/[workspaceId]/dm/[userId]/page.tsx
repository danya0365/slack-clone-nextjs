import { DMView } from '@/src/presentation/components/views/DMView';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Direct Message | Slack Clone',
  description: 'Direct message conversation in Slack clone',
};

interface DMPageProps {
  params: Promise<{
    workspaceId: string;
    userId: string;
  }>;
}

/**
 * Direct Message page
 * Main DM conversation view
 */
export default async function DMPage({ params }: DMPageProps) {
  const { workspaceId, userId } = await params;

  return <DMView workspaceId={workspaceId} otherUserId={userId} />;
}
