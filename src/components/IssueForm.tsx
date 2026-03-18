import { useState } from 'react';
import { useUser } from '@insforge/react';
import { issueService } from '../services/database';
import { IssuePriority, IssueStatus } from '../types';

interface IssueFormProps {
    projectId: string;
    onSuccess: () => void;
}

export default function IssueForm({ projectId, onSuccess }: IssueFormProps) {
    const { user } = useUser();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium' as IssuePriority,
        status: 'open' as IssueStatus,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (!user?.id) {
                setError('User not found');
                return;
            }

            await issueService.createIssue({
                project_id: projectId,
                title: formData.title,
                description: formData.description,
                priority: formData.priority,
                status: formData.status,
                created_by: user.id,
            });

            setFormData({
                title: '',
                description: '',
                priority: 'medium',
                status: 'open',
            });

            onSuccess();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error creating issue');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-4">
            {error && (
                <div className="p-4 bg-red-100 text-red-800 rounded-lg">{error}</div>
            )}

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Title *
                </label>
                <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Issue title"
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Description
                </label>
                <textarea
                    value={formData.description}
                    onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Issue description"
                    rows={4}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Priority
                    </label>
                    <select
                        value={formData.priority}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                priority: e.target.value as IssuePriority,
                            })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Status
                    </label>
                    <select
                        value={formData.status}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                status: e.target.value as IssueStatus,
                            })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                        <option value="closed">Closed</option>
                    </select>
                </div>
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                >
                    {loading ? 'Creating...' : 'Create Issue'}
                </button>
            </div>
        </form>
    );
}
