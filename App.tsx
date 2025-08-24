
import React, { useState, useCallback } from 'react';
import { AppState, Message } from './types';
import { getAnswerFromDocument } from './services/geminiService';
import Header from './components/Header';
import FileInput from './components/FileInput';
import ChatInterface from './components/ChatInterface';
import { BotIcon, FileTextIcon, TextCursorInputIcon } from './components/Icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [documentText, setDocumentText] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDocumentLoad = useCallback((text: string, name: string | null) => {
    setDocumentText(text);
    setFileName(name);
    setChatHistory([
      {
        role: 'model',
        content: `I've finished reading the document${name ? ` "${name}"` : ''}. What would you like to know?`,
      },
    ]);
    setAppState(AppState.CHAT);
  }, []);

  const handleSendMessage = useCallback(async (message: string) => {
    if (!documentText) return;

    const newUserMessage: Message = { role: 'user', content: message };
    setChatHistory(prev => [...prev, newUserMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const answer = await getAnswerFromDocument(documentText, message);
      const newModelMessage: Message = { role: 'model', content: answer };
      setChatHistory(prev => [...prev, newModelMessage]);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to get answer: ${errorMessage}`);
      const errorModelMessage: Message = { role: 'model', content: 'Sorry, I ran into an issue. Please try again.' };
      setChatHistory(prev => [...prev, errorModelMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [documentText]);
  
  const handleReset = useCallback(() => {
    setAppState(AppState.INPUT);
    setDocumentText(null);
    setChatHistory([]);
    setIsLoading(false);
    setError(null);
    setFileName(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col">
      <Header onReset={appState === AppState.CHAT ? handleReset : undefined} documentName={fileName} />
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        {appState === AppState.INPUT && (
          <div className="w-full max-w-2xl text-center">
             <div className="flex justify-center items-center gap-2 mb-4">
                <FileTextIcon className="w-8 h-8 text-cyan-400" />
                <h1 className="text-3xl font-bold text-slate-100">DocuQuery AI</h1>
            </div>
            <p className="text-slate-400 mb-8">Upload a document or paste text to start asking questions.</p>
            <FileInput onDocumentLoad={handleDocumentLoad} />
          </div>
        )}
        {appState === AppState.CHAT && (
          <ChatInterface
            chatHistory={chatHistory}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            error={error}
          />
        )}
      </main>
    </div>
  );
};

export default App;
