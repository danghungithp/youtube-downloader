
import React from 'react';
import type { VideoInfo } from '../types';

interface VideoPreviewProps {
    info: VideoInfo;
    onReset: () => void;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ info, onReset }) => {
    return (
        <div className="mb-6 bg-gray-900/50 p-4 rounded-lg flex flex-col sm:flex-row items-center gap-4">
            <img 
                src={info.thumbnailUrl} 
                alt={info.title} 
                className="w-full sm:w-40 h-auto rounded-md shadow-lg"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    // Fallback to a generic image if YouTube thumbnail fails (e.g., for private videos)
                    target.onerror = null; 
                    target.src = `https://picsum.photos/320/180?random=${info.id}`;
                }}
            />
            <div className="flex-1 text-center sm:text-left">
                <h2 className="text-lg font-semibold text-white">{info.title}</h2>
                <p className="text-sm text-gray-400">{info.author}</p>
                <p className="text-xs text-gray-500 mt-1">Thời lượng: {info.duration}</p>
            </div>
            <button 
                onClick={onReset}
                className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-3 rounded-lg text-sm transition-colors mt-4 sm:mt-0 self-center sm:self-start"
            >
                Tải link khác
            </button>
        </div>
    );
};
