
import React, { useState, useEffect, useRef } from 'react';
import { Message } from '../types';
import { Loader } from './Loader';
import { BotIcon, UserIcon, SendIcon } from './Icons';

interface ChatInterfaceProps {
    chatHistory: Message[];
    isLoading: boolean;
    onSendMessage: (message: string) => void;
    error: string | null;
}

const ChatMessage: React.FC<{ message: Message }> = ({ message }) => {
    const isModel = message.role === 'model';
    return (
        <div className={`flex items-start gap-4 ${isModel ? '' : 'justify-end'}`}>
            {isModel && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                    <BotIcon className="w-5 h-5 text-cyan-400" />
                </div>
            )}
            <div className={`max-w-md md:max-w-xl p-4 rounded-xl ${isModel ? 'bg-slate-700 text-slate-200' : 'bg-cyan-600 text-white'}`}>
                <p className="whitespace-pre-wrap">{message.content}</p>
            </div>
             {!isModel && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-slate-200" />
                </div>
            )}
        </div>
    );
};

const ChatInterface: React.FC<ChatInterfaceProps> = ({ chatHistory, isLoading, onSendMessage, error }) => {
    const [input, setInput] = useState('');
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatHistory, isLoading]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    return (
        <div className="w-full max-w-3xl h-[calc(100vh-150px)] flex flex-col bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex-grow p-6 overflow-y-auto space-y-6">
                {chatHistory.map((msg, index) => (
                    <ChatMessage key={index} message={msg} />
                ))}
                {isLoading && (
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                             <BotIcon className="w-5 h-5 text-cyan-400" />
                        </div>
                         <div className="max-w-md md:max-w-lg p-4 rounded-xl bg-slate-700">
                            <Loader />
                        </div>
                    </div>
                )}
                 {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                <div ref={chatEndRef} />
            </div>
            <div className="p-4 border-t border-slate-700">
                <form onSubmit={handleSend} className="flex items-center gap-4">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask a question about the document..."
                        className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-full focus:ring-2 focus:ring-cyan-500 focus:outline-none text-slate-200"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className="flex-shrink-0 w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center hover:bg-cyan-700 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
                        aria-label="Send message"
                    >
                        <SendIcon className="w-5 h-5 text-white" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatInterface;
