import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '@insforge/react';
import { projectService, issueService } from '../services/database';
import { Project, Issue } from '../types';
import Header from '../components/Header';
import AIAssistant from '../components/AIAssistant';

export default function Dashboard() {
    const { user } = useUser();
    const [projects, setProjects] = useState<Project[]>([]);
    const [recentIssues, setRecentIssues] = useState<Issue[]>([]);
    const [assignedIssues, setAssignedIssues] = useState<Issue[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAI, setShowAI] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Load projects
                const { data: projectsData } = await projectService.getProjects();
                setProjects(projectsData || []);

                // Load recent issues
                if (projectsData && projectsData.length > 0) {
                    const allIssues: Issue[] = [];
                    for (const project of projectsData) {
                        const { data: issuesData } = await issueService.getIssuesByProject(
                            project.id
                        );
                        if (issuesData) {
                            allIssues.push(...issuesData);
                        }
                    }
                    setRecentIssues(allIssues.sort((a, b) =>
                        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                    ).slice(0, 5));
                }

                // Load assigned issues
                if (user?.id) {
                    const { data: assigned } = await issueService.getAssignedIssues(user.id);
                    setAssignedIssues(assigned || []);
                }
            } catch (error) {
                console.error('Error loading dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [user?.id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg font-semibold">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header onAIClick={() => setShowAI(!showAI)} />

            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Projects Overview */}
                        <section className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Projects</h2>
                            {projects.length === 0 ? (
                                <p className="text-gray-600">No projects yet. Create one to get started!</p>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {projects.map((project) => (
                                        <Link
                                            key={project.id}
                                            to={`/projects/${project.id}`}
                                            className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
                                        >
                                            <h3 className="font-semibold text-gray-900">{project.name}</h3>
                                            <p className="text-sm text-gray-600 mt-1">
                                                {project.description || 'No description'}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Recent Issues */}
                        <section className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Issues</h2>
                            {recentIssues.length === 0 ? (
                                <p className="text-gray-600">No issues yet</p>
                            ) : (
                                <div className="space-y-4">
                                    {recentIssues.map((issue) => (
                                        <Link
                                            key={issue.id}
                                            to={`/issues/${issue.id}`}
                                            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                                        >
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{issue.title}</h3>
                                                <p className="text-sm text-gray-600">
                                                    {issue.status} • {issue.priority}
                                                </p>
                                            </div>
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-semibold ${issue.status === 'done'
                                                        ? 'bg-green-100 text-green-800'
                                                        : issue.status === 'in_progress'
                                                            ? 'bg-blue-100 text-blue-800'
                                                            : 'bg-gray-100 text-gray-800'
                                                    }`}
                                            >
                                                {issue.status}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Assigned Issues */}
                        <section className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                Assigned to You
                            </h2>
                            {assignedIssues.length === 0 ? (
                                <p className="text-gray-600">No issues assigned to you</p>
                            ) : (
                                <div className="space-y-4">
                                    {assignedIssues.map((issue) => (
                                        <Link
                                            key={issue.id}
                                            to={`/issues/${issue.id}`}
                                            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                                        >
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{issue.title}</h3>
                                                <p className="text-sm text-gray-600">{issue.priority} priority</p>
                                            </div>
                                            <span className="text-sm font-semibold text-gray-600">
                                                {issue.status}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>

                    {/* AI Assistant */}
                    {showAI && (
                        <div className="lg:col-span-1">
                            <AIAssistant />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
