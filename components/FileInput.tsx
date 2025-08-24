
import React, { useState, useCallback, useRef } from 'react';
import { usePdfParser } from '../hooks/usePdfParser';
import { Loader } from './Loader';
import { UploadCloudIcon, TextCursorInputIcon } from './Icons';

interface FileInputProps {
    onDocumentLoad: (text: string, fileName: string | null) => void;
}

type InputMode = 'upload' | 'text';

const FileInput: React.FC<FileInputProps> = ({ onDocumentLoad }) => {
    const [inputMode, setInputMode] = useState<InputMode>('upload');
    const [textInput, setTextInput] = useState('');
    const [dragActive, setDragActive] = useState(false);
    const { parsePdf, isParsing, error: parseError } = usePdfParser();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = useCallback(async (file: File) => {
        if (!file) return;
        if (file.type !== 'application/pdf') {
            alert('Please upload a valid PDF file.');
            return;
        }
        const text = await parsePdf(file);
        if (text) {
            onDocumentLoad(text, file.name);
        }
    }, [parsePdf, onDocumentLoad]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handlePasteText = () => {
        if (textInput.trim()) {
            onDocumentLoad(textInput.trim(), 'Pasted Text');
        }
    };
    
    const onButtonClick = () => {
        fileInputRef.current?.click();
    };


    return (
        <div className="w-full bg-slate-800 rounded-lg p-2 border border-slate-700">
            <div className="flex mb-2 border-b border-slate-700">
                <button 
                    onClick={() => setInputMode('upload')}
                    className={`flex-1 p-3 text-sm font-medium flex items-center justify-center gap-2 rounded-t-md transition-colors ${inputMode === 'upload' ? 'bg-slate-700/50 text-cyan-400' : 'text-slate-400 hover:bg-slate-700/30'}`}
                >
                    <UploadCloudIcon className="w-5 h-5" />
                    Upload PDF
                </button>
                <button 
                    onClick={() => setInputMode('text')}
                    className={`flex-1 p-3 text-sm font-medium flex items-center justify-center gap-2 rounded-t-md transition-colors ${inputMode === 'text' ? 'bg-slate-700/50 text-cyan-400' : 'text-slate-400 hover:bg-slate-700/30'}`}
                >
                    <TextCursorInputIcon className="w-5 h-5" />
                    Paste Text
                </button>
            </div>
            <div className="p-4">
                {isParsing && (
                    <div className="flex flex-col items-center justify-center h-48">
                        <Loader />
                        <p className="mt-4 text-slate-300">Parsing PDF, please wait...</p>
                    </div>
                )}
                {!isParsing && inputMode === 'upload' && (
                     <form onDragEnter={handleDrag} onSubmit={(e) => e.preventDefault()} className="h-48">
                        <input ref={fileInputRef} type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
                        <label 
                            htmlFor="dropzone-file" 
                            className={`flex flex-col items-center justify-center w-full h-full border-2 border-slate-600 border-dashed rounded-lg cursor-pointer bg-slate-800/50 hover:bg-slate-700/50 transition-colors ${dragActive ? 'border-cyan-400' : ''}`}
                            onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
                            onClick={onButtonClick}
                        >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloudIcon className="w-10 h-10 mb-3 text-slate-400" />
                                <p className="mb-2 text-sm text-slate-400"><span className="font-semibold text-cyan-400">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-slate-500">PDF only (max 5MB)</p>
                            </div>
                        </label>
                    </form> 
                )}
                {!isParsing && inputMode === 'text' && (
                    <div className="flex flex-col gap-4">
                         <textarea
                            value={textInput}
                            onChange={(e) => setTextInput(e.target.value)}
                            placeholder="Paste your text content here..."
                            className="w-full h-48 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none text-slate-300 resize-none"
                        />
                        <button 
                            onClick={handlePasteText}
                            disabled={!textInput.trim()}
                            className="w-full px-4 py-2 font-semibold text-white bg-cyan-600 rounded-md hover:bg-cyan-700 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
                        >
                            Analyze Text
                        </button>
                    </div>
                )}
                {parseError && <p className="text-red-400 text-sm mt-4 text-center">{parseError}</p>}
            </div>
        </div>
    );
};

export default FileInput;
