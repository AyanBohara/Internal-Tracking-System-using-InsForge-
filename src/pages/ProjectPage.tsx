import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useUser } from '@insforge/react';
import { projectService, issueService } from '../services/database';
import { Project, Issue } from '../types';
import Header from '../components/Header';
import IssueForm from '../components/IssueForm';

export default function ProjectPage() {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const { user } = useUser();
    const [project, setProject] = useState<Project | null>(null);
    const [issues, setIssues] = useState<Issue[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [filterStatus, setFilterStatus] = useState<string>('all');

    useEffect(() => {
        if (!projectId) return;

        const loadData = async () => {
            try {
                const { data: projectData } = await projectService.getProjectById(projectId);
                setProject(projectData);

                const { data: issuesData } = await issueService.getIssuesByProject(projectId);
                setIssues(issuesData || []);
            } catch (error) {
                console.error('Error loading project:', error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [projectId]);

    const filteredIssues = filterStatus === 'all'
        ? issues
        : issues.filter(i => i.status === filterStatus);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg font-semibold">Loading...</div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg font-semibold text-red-600">Project not found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="max-w-6xl mx-auto px-4 py-8">
                <div className="mb-8">
                    <button
                        onClick={() => navigate('/')}
                        className="text-blue-600 hover:text-blue-700 font-semibold mb-4"
                    >
                        ← Back to Dashboard
                    </button>
                    <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
                    {project.description && (
                        <p className="text-gray-600 mt-2">{project.description}</p>
                    )}
                </div>

                <div className="bg-white rounded-lg shadow p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setFilterStatus('all')}
                                className={`px-4 py-2 rounded-lg font-semibold transition ${filterStatus === 'all'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                All
                            </button>
                            {['open', 'in_progress', 'done', 'closed'].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status)}
                                    className={`px-4 py-2 rounded-lg font-semibold transition ${filterStatus === status
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    {status.replace('_', ' ')}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                        >
                            + New Issue
                        </button>
                    </div>

                    {showForm && (
                        <IssueForm
                            projectId={projectId}
                            onSuccess={async () => {
                                setShowForm(false);
                                const { data } = await issueService.getIssuesByProject(projectId);
                                setIssues(data || []);
                            }}
                        />
                    )}

                    <div className="space-y-4">
                        {filteredIssues.length === 0 ? (
                            <p className="text-gray-600 text-center py-8">
                                {filterStatus === 'all' ? 'No issues' : `No ${filterStatus} issues`}
                            </p>
                        ) : (
                            filteredIssues.map((issue) => (
                                <Link
                                    key={issue.id}
                                    to={`/issues/${issue.id}`}
                                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-blue-50 transition"
                                >
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900">{issue.title}</h3>
                                        <p className="text-sm text-gray-600 mt-1">
                                            {issue.description?.substring(0, 100)}
                                            {issue.description && issue.description.length > 100 ? '...' : ''}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4 ml-4">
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
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${issue.status === 'done'
                                                    ? 'bg-green-100 text-green-800'
                                                    : issue.status === 'in_progress'
                                                        ? 'bg-blue-100 text-blue-800'
                                                        : issue.status === 'closed'
                                                            ? 'bg-gray-100 text-gray-800'
                                                            : 'bg-purple-100 text-purple-800'
                                                }`}
                                        >
                                            {issue.status}
                                        </span>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
