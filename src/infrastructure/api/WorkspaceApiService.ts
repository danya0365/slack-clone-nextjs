import { apiClient } from "./client";
import type { Workspace, WorkspaceMember } from "@/src/domain/entities/Workspace";
import type { WorkspaceRepository } from "@/src/domain/repositories/WorkspaceRepository";

export class WorkspaceApiService implements WorkspaceRepository {
  async getWorkspacesByUserId(userId: string): Promise<Workspace[]> {
    const response = await apiClient.get<Workspace[]>(`/workspaces/user/${userId}`);
    return response.data;
  }

  async getWorkspaceById(workspaceId: string): Promise<Workspace | null> {
    try {
      const response = await apiClient.get<Workspace>(`/workspaces/${workspaceId}`);
      return response.data;
    } catch {
      return null;
    }
  }

  async createWorkspace(workspace: Omit<Workspace, "id" | "createdAt" | "updatedAt">): Promise<Workspace> {
    const response = await apiClient.post<Workspace>("/workspaces", workspace);
    return response.data;
  }

  async updateWorkspace(workspaceId: string, updates: Partial<Workspace>): Promise<Workspace> {
    const response = await apiClient.patch<Workspace>(`/workspaces/${workspaceId}`, updates);
    return response.data;
  }

  async deleteWorkspace(workspaceId: string): Promise<void> {
    await apiClient.delete(`/workspaces/${workspaceId}`);
  }

  async getWorkspaceMembers(workspaceId: string): Promise<WorkspaceMember[]> {
    const response = await apiClient.get<WorkspaceMember[]>(`/workspaces/${workspaceId}/members`);
    return response.data;
  }

  async addWorkspaceMember(member: Omit<WorkspaceMember, "id" | "joinedAt">): Promise<WorkspaceMember> {
    const response = await apiClient.post<WorkspaceMember>(`/workspaces/${member.workspaceId}/members`, member);
    return response.data;
  }

  async removeWorkspaceMember(workspaceId: string, userId: string): Promise<void> {
    await apiClient.delete(`/workspaces/${workspaceId}/members/${userId}`);
  }

  async updateMemberRole(workspaceId: string, userId: string, role: string): Promise<WorkspaceMember> {
    const response = await apiClient.patch<WorkspaceMember>(
      `/workspaces/${workspaceId}/members/${userId}`,
      { role }
    );
    return response.data;
  }
}
