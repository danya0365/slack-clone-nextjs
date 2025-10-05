import { redirect } from 'next/navigation';

/**
 * Main app entry
 * Redirects to the default workspace and channel
 */
export default function MainPage() {
  // Redirect to first workspace and first channel
  redirect('/workspace/ws-1/channel/ch-1');
}
