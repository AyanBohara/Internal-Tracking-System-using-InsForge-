import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '@insforge/react';
import { issueService, commentService, profileService } from '../services/database';
import { Issue, Comment, Profile } from '../types';
import Header from '../components/Header';
import CommentSection from '../components/CommentSection';

export default function IssuePage() {
    const { issueId } = useParams<{ issueId: string }>();
    const navigate = useNavigate();
    const { user } = useUser();
    const [issue, setIssue] = useState<Issue | null>(null);
    const [comments, setComments] = useState<Comment[]>([]);
    const [profiles, setProfiles] = useState<Record<string, Profile>>({});
    const [loading, setLoading] = useState(true);
    const [statusUpdating, setStatusUpdating] = useState(false);

    useEffect(() => {
        if (!issueId) return;

        const loadData = async () => {
            try {
                const { data: issueData } = await issueService.getIssueById(issueId);
                setIssue(issueData);

                const { data: commentsData } = await commentService.getCommentsByIssue(issueId);
                setComments(commentsData || []);

                // Load profiles for comments
                if (issueData) {
                    const profileIds = [
                        issueData.created_by,
                        issueData.assigned_to,
                        ...(commentsData?.map(c => c.user_id) || [])
                    ].filter(Boolean);

                    const profileMap: Record<string, Profile> = {};
                    for (const profileId of profileIds) {
                        const { data: profileData } = await profileService.getProfileById(profileId);
                        if (profileData) {
                            profileMap[profileId] = profileData;
                        }
                    }
                    setProfiles(profileMap);
                }
            } catch (error) {
                console.error('Error loading issue:', error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [issueId]);

    const handleStatusChange = async (newStatus: string) => {
        if (!issue || !issueId) return;

        setStatusUpdating(true);
        try {
            const { data } = await issueService.updateIssue(issueId, {
                status: newStatus as any
            });
            if (data) {
                setIssue(data);
            }
        } catch (error) {
            console.error('Error updating status:', error);
        } finally {
            setStatusUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg font-semibold">Loading...</div>
            </div>
        );
    }

    if (!issue) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg font-semibold text-red-600">Issue not found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="max-w-4xl mx-auto px-4 py-8">
                <button
                    onClick={() => navigate(-1)}
                    className="text-blue-600 hover:text-blue-700 font-semibold mb-4"
                >
                    ← Back
                </button>

                <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2 space-y-6">
                        {/* Issue Details */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-start justify-between mb-4">
                                <h1 className="text-3xl font-bold text-gray-900">{issue.title}</h1>
                                <div className="flex gap-2">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-semibold ${issue.priority === 'critical'
                                                ? 'bg-red-100 text-red-800'
                                                : issue.priority === 'high'
                                                    ? 'bg-orange-100 text-orange-800'
                                                    : issue.priority === 'medium'
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : 'bg-green-100 text-green-800'
                                            }`}
                                    >
                                        {issue.priority}
                                    </span>
                                </div>
                            </div>

                            <p className="text-gray-600 mb-6">{issue.description}</p>

                            {/* Status selector */}
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Status
                                </label>
                                <select
                                    value={issue.status}
                                    onChange={(e) => handleStatusChange(e.target.value)}
                                    disabled={statusUpdating}
                                    className="px-4 py-2 border border-gray-300 rounded-lg font-semibold disabled:opacity-50"
                                >
                                    <option value="open">Open</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="done">Done</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>
                        </div>

                        {/* Comments Section */}
                        <CommentSection
                            issueId={issueId}
                            comments={comments}
                            profiles={profiles}
                            onCommentAdded={async () => {
                                const { data } = await commentService.getCommentsByIssue(issueId);
                                setComments(data || []);
                            }}
                        />
                    </div>

                    {/* Sidebar */}
                    <div className="bg-white rounded-lg shadow p-6 h-fit">
                        <h3 className="font-semibold text-gray-900 mb-4">Details</h3>

                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-gray-600">Status</p>
                                <p className="font-semibold text-gray-900 capitalize">
                                    {issue.status.replace('_', ' ')}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-600">Priority</p>
                                <p className="font-semibold text-gray-900 capitalize">
                                    {issue.priority}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-600">Assigned to</p>
                                <p className="font-semibold text-gray-900">
                                    {issue.assigned_to
                                        ? profiles[issue.assigned_to]?.full_name || 'Unknown'
                                        : 'Unassigned'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-600">Created by</p>
                                <p className="font-semibold text-gray-900">
                                    {profiles[issue.created_by]?.full_name || 'Unknown'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-600">Created</p>
                                <p className="font-semibold text-gray-900">
                                    {new Date(issue.created_at).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
