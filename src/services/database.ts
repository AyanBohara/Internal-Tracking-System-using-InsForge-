import { insforge } from '../lib/insforge';
import {
    Project,
    Issue,
    Comment,
    Profile,
    ProjectMember,
    AIConversation,
    AIMessage,
} from '../types';

// Project services
export const projectService = {
    async createProject(name: string, description: string | null = null) {
        const { data, error } = await insforge.database
            .from('projects')
            .insert([{ name, description }])
            .select();

        return { data: data?.[0], error };
    },

    async getProjects() {
        const { data, error } = await insforge.database
            .from('projects')
            .select('*')
            .order('created_at', { ascending: false });

        return { data: data as Project[], error };
    },

    async getProjectById(id: string) {
        const { data, error } = await insforge.database
            .from('projects')
            .select('*')
            .eq('id', id)
            .single();

        return { data: data as Project, error };
    },

    async updateProject(id: string, updates: Partial<Project>) {
        const { data, error } = await insforge.database
            .from('projects')
            .update(updates)
            .eq('id', id)
            .select();

        return { data: data?.[0], error };
    },
};

// Issue services
export const issueService = {
    async createIssue(issue: Omit<Issue, 'id' | 'created_at' | 'updated_at'>) {
        const { data, error } = await insforge.database
            .from('issues')
            .insert([issue])
            .select();

        return { data: data?.[0], error };
    },

    async getIssuesByProject(projectId: string) {
        const { data, error } = await insforge.database
            .from('issues')
            .select('*')
            .eq('project_id', projectId)
            .order('created_at', { ascending: false });

        return { data: data as Issue[], error };
    },

    async getIssueById(id: string) {
        const { data, error } = await insforge.database
            .from('issues')
            .select('*')
            .eq('id', id)
            .single();

        return { data: data as Issue, error };
    },

    async updateIssue(id: string, updates: Partial<Issue>) {
        const { data, error } = await insforge.database
            .from('issues')
            .update(updates)
            .eq('id', id)
            .select();

        return { data: data?.[0], error };
    },

    async getAssignedIssues(userId: string) {
        const { data, error } = await insforge.database
            .from('issues')
            .select('*')
            .eq('assigned_to', userId)
            .order('created_at', { ascending: false });

        return { data: data as Issue[], error };
    },
};

// Comment services
export const commentService = {
    async createComment(issueId: string, userId: string, content: string) {
        const { data, error } = await insforge.database
            .from('comments')
            .insert([{ issue_id: issueId, user_id: userId, content }])
            .select();

        return { data: data?.[0], error };
    },

    async getCommentsByIssue(issueId: string) {
        const { data, error } = await insforge.database
            .from('comments')
            .select('*')
            .eq('issue_id', issueId)
            .order('created_at', { ascending: true });

        return { data: data as Comment[], error };
    },

    async updateComment(id: string, content: string) {
        const { data, error } = await insforge.database
            .from('comments')
            .update({ content })
            .eq('id', id)
            .select();

        return { data: data?.[0], error };
    },

    async deleteComment(id: string) {
        const { data, error } = await insforge.database
            .from('comments')
            .delete()
            .eq('id', id);

        return { data, error };
    },
};

// Profile services
export const profileService = {
    async getProfileById(id: string) {
        const { data, error } = await insforge.database
            .from('profiles')
            .select('*')
            .eq('id', id)
            .single();

        return { data: data as Profile, error };
    },

    async updateProfile(id: string, updates: Partial<Profile>) {
        const { data, error } = await insforge.database
            .from('profiles')
            .update(updates)
            .eq('id', id)
            .select();

        return { data: data?.[0], error };
    },
};

// Project member services
export const projectMemberService = {
    async addProjectMember(
        projectId: string,
        userId: string,
        role: 'member' | 'admin' | 'owner'
    ) {
        const { data, error } = await insforge.database
            .from('project_members')
            .insert([{ project_id: projectId, user_id: userId, role }])
            .select();

        return { data: data?.[0], error };
    },

    async getProjectMembers(projectId: string) {
        const { data, error } = await insforge.database
            .from('project_members')
            .select('*')
            .eq('project_id', projectId);

        return { data: data as ProjectMember[], error };
    },
};

// AI services
export const aiService = {
    async createConversation(
        userId: string,
        projectId?: string,
        issueId?: string
    ) {
        const { data, error } = await insforge.database
            .from('ai_conversations')
            .insert([{ user_id: userId, project_id: projectId, issue_id: issueId }])
            .select();

        return { data: data?.[0], error };
    },

    async addMessage(
        conversationId: string,
        role: 'user' | 'assistant',
        content: string
    ) {
        const { data, error } = await insforge.database
            .from('ai_messages')
            .insert([{ conversation_id: conversationId, role, content }])
            .select();

        return { data: data?.[0], error };
    },

    async getConversationMessages(conversationId: string) {
        const { data, error } = await insforge.database
            .from('ai_messages')
            .select('*')
            .eq('conversation_id', conversationId)
            .order('created_at', { ascending: true });

        return { data: data as AIMessage[], error };
    },
};
