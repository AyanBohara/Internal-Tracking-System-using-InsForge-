import { useEffect, useState, useRef } from 'react';
import { useUser } from '@insforge/react';
import { aiService, aiService as dbAiService } from '../services/database';
import { AIMessage } from '../types';

export default function AIAssistant() {
    const { user } = useUser();
    const [messages, setMessages] = useState<AIMessage[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [conversationId, setConversationId] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initConversation = async () => {
            if (!user?.id) return;

            try {
                const { data } = await aiService.createConversation(user.id);
                if (data) {
                    setConversationId(data.id);
                }
            } catch (error) {
                console.error('Error creating conversation:', error);
            }
        };

        initConversation();
    }, [user?.id]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !conversationId || loading) return;

        const userMessage = input;
        setInput('');

        // Add user message to UI
        const newUserMessage: AIMessage = {
            id: Date.now().toString(),
            conversation_id: conversationId,
            role: 'user',
            content: userMessage,
            created_at: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, newUserMessage]);
        setLoading(true);

        try {
            // Save user message
            await dbAiService.addMessage(conversationId, 'user', userMessage);

            // For now, create a simple assistant response (in production, call your AI backend)
            const assistantResponse =
                'Thank you for your message! This is a placeholder response. In production, this would call your AI backend via an InsForge edge function.';

            // Save assistant message
            const { data } = await dbAiService.addMessage(
                conversationId,
                'assistant',
                assistantResponse
            );

            if (data) {
                setMessages((prev) => [...prev, data]);
            }
        } catch (error) {
            console.error('Error sending message:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed right-4 bottom-4 bg-white rounded-lg shadow-xl w-96 h-96 flex flex-col border border-gray-200 z-50">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-t-lg font-semibold">
                💬 AI Assistant
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                    <p className="text-gray-600 text-center py-8">
                        Ask me anything about your projects and issues!
                    </p>
                )}

                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'
                            }`}
                    >
                        <div
                            className={`max-w-xs px-4 py-2 rounded-lg ${message.role === 'user'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-900'
                                }`}
                        >
                            {message.content}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                            <span className="animate-pulse">AI is thinking...</span>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <form
                onSubmit={handleSendMessage}
                className="border-t border-gray-200 p-4 space-y-2"
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a question..."
                    disabled={loading}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                >
                    Send
                </button>
            </form>
        </div>
    );
}
