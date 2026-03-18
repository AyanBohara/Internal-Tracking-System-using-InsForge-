import { UserButton, SignedIn } from '@insforge/react';
import { Link, useNavigate } from 'react-router-dom';

interface HeaderProps {
    onAIClick?: () => void;
}

export default function Header({ onAIClick }: HeaderProps) {
    const navigate = useNavigate();

    return (
        <header className="bg-white shadow">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                <Link
                    to="/"
                    className="text-2xl font-bold text-blue-600 hover:text-blue-700"
                >
                    IssueTracker
                </Link>

                <div className="flex items-center gap-4">
                    {onAIClick && (
                        <button
                            onClick={onAIClick}
                            className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-semibold hover:bg-purple-200 transition"
                        >
                            💬 AI Assistant
                        </button>
                    )}

                    <SignedIn>
                        <UserButton />
                    </SignedIn>
                </div>
            </nav>
        </header>
    );
}
