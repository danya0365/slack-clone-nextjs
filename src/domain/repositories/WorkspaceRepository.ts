import type { Workspace, WorkspaceMember } from "../entities/Workspace";

export interface WorkspaceRepository {
  getWorkspacesByUserId(userId: string): Promise<Workspace[]>;
  getWorkspaceById(workspaceId: string): Promise<Workspace | null>;
  createWorkspace(workspace: Omit<Workspace, "id" | "createdAt" | "updatedAt">): Promise<Workspace>;
  updateWorkspace(workspaceId: string, updates: Partial<Workspace>): Promise<Workspace>;
  deleteWorkspace(workspaceId: string): Promise<void>;
  
  getWorkspaceMembers(workspaceId: string): Promise<WorkspaceMember[]>;
  addWorkspaceMember(member: Omit<WorkspaceMember, "id" | "joinedAt">): Promise<WorkspaceMember>;
  removeWorkspaceMember(workspaceId: string, userId: string): Promise<void>;
  updateMemberRole(workspaceId: string, userId: string, role: string): Promise<WorkspaceMember>;
}
