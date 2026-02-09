
import React from 'react';
import { VideoIcon, AudioIcon } from './icons';

interface UrlInputFormProps {
    url: string;
    setUrl: (url: string) => void;
    onFetch: (type: 'video' | 'audio') => void;
    isLoading: boolean;
}

export const UrlInputForm: React.FC<UrlInputFormProps> = ({ url, setUrl, onFetch, isLoading }) => {
    const handleSubmit = (e: React.FormEvent, type: 'video' | 'audio') => {
        e.preventDefault();
        onFetch(type);
    };

    return (
        <div className="animate-fade-in">
            <div className="relative mb-4">
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full bg-gray-900 border-2 border-gray-700 focus:border-red-500 focus:ring-red-500 rounded-lg p-4 text-white text-lg transition-colors duration-300"
                    disabled={isLoading}
                />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                    onClick={(e) => handleSubmit(e, 'video')}
                    disabled={isLoading}
                    className="flex items-center justify-center w-full bg-red-600 hover:bg-red-700 disabled:bg-red-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-transform duration-200 transform hover:scale-105"
                >
                    <VideoIcon />
                    <span className="ml-2">Tải Video</span>
                </button>
                <button
                    onClick={(e) => handleSubmit(e, 'audio')}
                    disabled={isLoading}
                    className="flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-transform duration-200 transform hover:scale-105"
                >
                    <AudioIcon />
                    <span className="ml-2">Tải Âm Thanh</span>
                </button>
            </div>
        </div>
    );
};
