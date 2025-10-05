import { ChannelView } from '@/src/presentation/components/views/ChannelView';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Channel | Slack Clone',
  description: 'Channel conversation in Slack clone',
};

interface ChannelPageProps {
  params: Promise<{
    workspaceId: string;
    channelId: string;
  }>;
}

/**
 * Channel page
 * Main channel conversation view
 */
export default async function ChannelPage({ params }: ChannelPageProps) {
  const { workspaceId, channelId } = await params;

  return <ChannelView workspaceId={workspaceId} channelId={channelId} />;
}
