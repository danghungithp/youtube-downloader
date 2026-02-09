import React from 'react';
import type { DownloadOption, VideoInfo } from '../types';
import { DownloadIcon } from './icons';

const API_BASE_URL = 'http://localhost:4000';

interface DownloadOptionsProps {
    options: DownloadOption[];
    type: 'video' | 'audio' | null;
    info: VideoInfo;
}

export const DownloadOptions: React.FC<DownloadOptionsProps> = ({ options, type, info }) => {
    const filteredOptions = options.filter(option => option.type === type);

    return (
        <div>
            <h3 className="text-xl font-bold mb-4 text-center text-gray-300">
                Các lựa chọn tải {type === 'video' ? 'Video' : 'Âm Thanh'}
            </h3>
            <div className="space-y-3">
                {filteredOptions.map((option) => {
                    const downloadUrl = `${API_BASE_URL}/api/download?videoId=${info.id}&itag=${option.itag}&format=${option.format}&title=${encodeURIComponent(info.title)}`;
                    return (
                        <a
                            key={option.itag}
                            href={downloadUrl}
                            rel="noopener noreferrer"
                            className="flex justify-between items-center bg-gray-700 hover:bg-gray-600/80 p-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02]"
                        >
                            <div className="flex items-center">
                                <span className={`font-bold ${option.type === 'video' ? 'text-red-400' : 'text-blue-400'} w-24 truncate`}>{option.quality}</span>
                                <span className="text-gray-400 text-sm w-16">{option.format}</span>
                                <span className="text-gray-300 text-sm">{option.size}</span>
                            </div>
                            <div className="flex items-center text-green-400 hover:text-green-300">
                                <DownloadIcon />
                                <span className="ml-2 font-semibold">Tải xuống</span>
                            </div>
                        </a>
                    );
                })}
            </div>
        </div>
    );
};
