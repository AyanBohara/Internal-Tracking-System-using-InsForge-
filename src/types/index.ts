// User/Profile types
export interface Profile {
    id: string;
    email: string;
    full_name: string | null;
    avatar_url: string | null;
    created_at: string;
    updated_at: string;
}

// Project types
export interface Project {
    id: string;
    name: string;
    description: string | null;
    owner_id: string;
    created_at: string;
    updated_at: string;
}

export interface ProjectMember {
    id: string;
    project_id: string;
    user_id: string;
    role: 'owner' | 'admin' | 'member';
    created_at: string;
}

// Issue types
export type IssueStatus = 'open' | 'in_progress' | 'done' | 'closed';
export type IssuePriority = 'low' | 'medium' | 'high' | 'critical';

export interface Issue {
    id: string;
    project_id: string;
    title: string;
    description: string | null;
    status: IssueStatus;
    priority: IssuePriority;
    assigned_to: string | null;
    created_by: string;
    created_at: string;
    updated_at: string;
}

// Comment types
export interface Comment {
    id: string;
    issue_id: string;
    user_id: string;
    content: string;
    created_at: string;
    updated_at: string;
}

// AI types
export interface AIConversation {
    id: string;
    user_id: string;
    project_id: string | null;
    issue_id: string | null;
    created_at: string;
}

export interface AIMessage {
    id: string;
    conversation_id: string;
    role: 'user' | 'assistant';
    content: string;
    created_at: string;
}

// API response types
export interface ApiResponse<T> {
    data: T | null;
    error: Error | null;
}
