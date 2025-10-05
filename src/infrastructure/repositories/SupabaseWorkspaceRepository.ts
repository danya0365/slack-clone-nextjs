import { createClient } from "@/src/infrastructure/supabase/client";
import type { Workspace, WorkspaceMember, WorkspaceRole } from "@/src/domain/entities/Workspace";
import type { WorkspaceRepository } from "@/src/domain/repositories/WorkspaceRepository";

type SupabaseClient = ReturnType<typeof createClient>;

export class SupabaseWorkspaceRepository implements WorkspaceRepository {
  private supabase: SupabaseClient;

  constructor(supabase?: SupabaseClient) {
    this.supabase = supabase || createClient();
  }

  async getWorkspacesByUserId(userId: string): Promise<Workspace[]> {
    const { data, error } = await this.supabase
      .from("workspace_members")
      .select(`
        workspace_id,
        workspaces (*)
      `)
      .eq("user_id", userId);

    if (error) throw error;

    return (data || [])
      .map((item) => item.workspaces ? this.mapToWorkspace(item.workspaces) : null)
      .filter((w): w is Workspace => w !== null);
  }

  async getWorkspaceById(workspaceId: string): Promise<Workspace | null> {
    const { data, error } = await this.supabase
      .from("workspaces")
      .select("*")
      .eq("id", workspaceId)
      .single();

    if (error) return null;
    return this.mapToWorkspace(data);
  }

  async createWorkspace(
    workspace: Omit<Workspace, "id" | "createdAt" | "updatedAt">
  ): Promise<Workspace> {
    const { data, error } = await this.supabase
      .from("workspaces")
      .insert({
        name: workspace.name,
        slug: workspace.slug,
        icon_url: workspace.iconUrl,
        owner_id: workspace.ownerId,
      })
      .select()
      .single();

    if (error) throw error;
    return this.mapToWorkspace(data);
  }

  async updateWorkspace(
    workspaceId: string,
    updates: Partial<Workspace>
  ): Promise<Workspace> {
    const { data, error } = await this.supabase
      .from("workspaces")
      .update({
        name: updates.name,
        slug: updates.slug,
        icon_url: updates.iconUrl,
      })
      .eq("id", workspaceId)
      .select()
      .single();

    if (error) throw error;
    return this.mapToWorkspace(data);
  }

  async deleteWorkspace(workspaceId: string): Promise<void> {
    const { error } = await this.supabase
      .from("workspaces")
      .delete()
      .eq("id", workspaceId);

    if (error) throw error;
  }

  async getWorkspaceMembers(workspaceId: string): Promise<WorkspaceMember[]> {
    const { data, error } = await this.supabase
      .from("workspace_members")
      .select(`
        *,
        profiles (*)
      `)
      .eq("workspace_id", workspaceId);

    if (error) throw error;

    return (data || []).map((item) => ({
      id: item.id,
      workspaceId: item.workspace_id,
      userId: item.user_id,
      role: item.role as WorkspaceRole,
      joinedAt: new Date(item.joined_at),
    }));
  }

  async addWorkspaceMember(
    member: Omit<WorkspaceMember, "id" | "joinedAt">
  ): Promise<WorkspaceMember> {
    const { data, error } = await this.supabase
      .from("workspace_members")
      .insert({
        workspace_id: member.workspaceId,
        user_id: member.userId,
        role: member.role,
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      workspaceId: data.workspace_id,
      userId: data.user_id,
      role: data.role as WorkspaceRole,
      joinedAt: new Date(data.joined_at),
    };
  }

  async removeWorkspaceMember(
    workspaceId: string,
    userId: string
  ): Promise<void> {
    const { error } = await this.supabase
      .from("workspace_members")
      .delete()
      .eq("workspace_id", workspaceId)
      .eq("user_id", userId);

    if (error) throw error;
  }

  async updateMemberRole(
    workspaceId: string,
    userId: string,
    role: string
  ): Promise<WorkspaceMember> {
    const { data, error } = await this.supabase
      .from("workspace_members")
      .update({ role })
      .eq("workspace_id", workspaceId)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      workspaceId: data.workspace_id,
      userId: data.user_id,
      role: data.role as WorkspaceRole,
      joinedAt: new Date(data.joined_at),
    };
  }

  private mapToWorkspace(data: Record<string, unknown>): Workspace {
    return {
      id: data.id as string,
      name: data.name as string,
      slug: data.slug as string,
      iconUrl: data.icon_url as string | undefined,
      ownerId: data.owner_id as string,
      createdAt: new Date(data.created_at as string),
      updatedAt: new Date(data.updated_at as string),
    };
  }
}
