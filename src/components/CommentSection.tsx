import { useState } from 'react';
import { useUser } from '@insforge/react';
import { commentService, profileService } from '../services/database';
import { Comment, Profile } from '../types';

interface CommentSectionProps {
    issueId: string;
    comments: Comment[];
    profiles: Record<string, Profile>;
    onCommentAdded: () => void;
}

export default function CommentSection({
    issueId,
    comments,
    profiles,
    onCommentAdded,
}: CommentSectionProps) {
    const { user } = useUser();
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAddComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user?.id || !newComment.trim()) return;

        setLoading(true);
        setError(null);

        try {
            await commentService.createComment(issueId, user.id, newComment);
            setNewComment('');
            onCommentAdded();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error adding comment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Comments</h2>

            {/* Comments List */}
            <div className="space-y-4">
                {comments.length === 0 ? (
                    <p className="text-gray-600">No comments yet</p>
                ) : (
                    comments.map((comment) => (
                        <div
                            key={comment.id}
                            className="flex gap-4 p-4 border border-gray-200 rounded-lg"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="font-semibold text-gray-900">
                                        {profiles[comment.user_id]?.full_name || 'Unknown User'}
                                    </span>
                                    <span className="text-sm text-gray-600">
                                        {new Date(comment.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <p className="text-gray-700">{comment.content}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="border-t border-gray-200 pt-4">
                {error && (
                    <div className="p-4 bg-red-100 text-red-800 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <div className="mb-4">
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={3}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || !newComment.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                >
                    {loading ? 'Adding...' : 'Add Comment'}
                </button>
            </form>
        </div>
    );
}
