"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { WorkspaceLayout } from "@/src/presentation/components/templates/WorkspaceLayout";
import { useAuth } from "@/src/presentation/hooks/useAuth";
import { useWorkspaces } from "@/src/presentation/hooks/useWorkspaces";

export default function WorkspacePage() {
  const router = useRouter();
  const { currentUser, isAuthenticated } = useAuth();
  const { workspaces, loading, createWorkspace } = useWorkspaces();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    // Create default workspace if user has none
    if (!loading && workspaces.length === 0 && currentUser) {
      const slug = currentUser.displayName.toLowerCase().replace(/\s/g, "-");
      createWorkspace({
        name: `${currentUser.displayName}'s Workspace`,
        slug: `${slug}-${Date.now()}`,
      }).catch(console.error);
    }
  }, [isAuthenticated, workspaces, loading, currentUser, router, createWorkspace]);

  if (!isAuthenticated || loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>กำลังโหลด...</p>
      </div>
    );
  }

  return <WorkspaceLayout />;
}
