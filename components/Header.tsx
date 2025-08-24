
import React from 'react';
import { RefreshCwIcon, FileTextIcon } from './Icons';

interface HeaderProps {
    onReset?: () => void;
    documentName?: string | null;
}

const Header: React.FC<HeaderProps> = ({ onReset, documentName }) => {
    return (
        <header className="w-full p-4 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
            <div className="max-w-5xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <FileTextIcon className="w-6 h-6 text-cyan-400" />
                    <h1 className="text-xl font-semibold text-slate-100">
                        DocuQuery AI
                        {documentName && <span className="text-sm font-normal text-slate-400 ml-2 hidden sm:inline">/ {documentName}</span>}
                    </h1>
                </div>
                {onReset && (
                    <button
                        onClick={onReset}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-300 bg-slate-800 rounded-md hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        aria-label="Start new chat"
                    >
                        <RefreshCwIcon className="w-4 h-4" />
                        <span className="hidden sm:inline">New Document</span>
                    </button>
                )}
            </div>
        </header>
    );
};

export default Header;
