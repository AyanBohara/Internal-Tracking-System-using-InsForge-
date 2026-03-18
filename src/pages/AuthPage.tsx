import { SignInButton, SignUpButton, SignedOut } from '@insforge/react';

export default function AuthPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">IssueTracker</h1>
                    <p className="text-gray-600">Manage projects and issues efficiently</p>
                </div>

                <SignedOut>
                    <div className="space-y-4">
                        <SignInButton>
                            <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 transition">
                                Sign In
                            </button>
                        </SignInButton>
                        <SignUpButton>
                            <button className="w-full bg-gray-200 text-gray-900 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300 transition">
                                Sign Up
                            </button>
                        </SignUpButton>
                    </div>
                </SignedOut>
            </div>
        </div>
    );
}
