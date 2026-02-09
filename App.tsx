import React, { useState, useCallback } from 'react';
import type { VideoInfo, DownloadOption } from './types';
import { UrlInputForm } from './components/UrlInputForm';
import { VideoPreview } from './components/VideoPreview';
import { DownloadOptions } from './components/DownloadOptions';
import { Loader } from './components/Loader';
import { LogoIcon } from './components/icons';

const API_BASE_URL = 'http://localhost:4000';

const fetchVideoInfo = async (url: string): Promise<{ videoInfo: VideoInfo; downloadOptions: DownloadOption[] }> => {
    const response = await fetch(`${API_BASE_URL}/api/info?url=${encodeURIComponent(url)}`);
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Lỗi máy chủ: ${response.statusText}`);
    }

    return response.json();
};

export default function App() {
    const [url, setUrl] = useState('');
    const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
    const [downloadOptions, setDownloadOptions] = useState<DownloadOption[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [downloadType, setDownloadType] = useState<'video' | 'audio' | null>(null);

    const handleFetch = useCallback(async (type: 'video' | 'audio') => {
        if (!url.trim()) {
            setError("Vui lòng nhập URL YouTube.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setVideoInfo(null);
        setDownloadOptions([]);
        setDownloadType(type);

        try {
            const { videoInfo, downloadOptions } = await fetchVideoInfo(url);
            setVideoInfo(videoInfo);
            setDownloadOptions(downloadOptions);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Đã xảy ra lỗi không xác định.");
            }
        } finally {
            setIsLoading(false);
        }
    }, [url]);

    const handleReset = () => {
        setUrl('');
        setVideoInfo(null);
        setDownloadOptions([]);
        setIsLoading(false);
        setError(null);
        setDownloadType(null);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-transparent to-blue-600/20 opacity-50"></div>
            <div className="w-full max-w-2xl mx-auto z-10">
                <header className="text-center mb-8">
                    <div className="flex items-center justify-center gap-4 mb-2">
                         <LogoIcon />
                         <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">
                             YouTube Downloader
                         </h1>
                    </div>
                    <p className="text-gray-400">Dán link video YouTube để tải video hoặc âm thanh.</p>
                </header>

                <main className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-2xl shadow-black/30 p-6 md:p-8 transition-all duration-500">
                    {!videoInfo && !isLoading && (
                        <UrlInputForm
                            url={url}
                            setUrl={setUrl}
                            onFetch={handleFetch}
                            isLoading={isLoading}
                        />
                    )}

                    {isLoading && <Loader message="Đang lấy thông tin video..." />}

                    {error && (
                        <div className="text-center">
                            <p className="text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</p>
                            <button
                                onClick={handleReset}
                                className="mt-4 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                            >
                                Thử lại
                            </button>
                        </div>
                    )}

                    {videoInfo && !isLoading && (
                        <div className="animate-fade-in">
                            <VideoPreview info={videoInfo} onReset={handleReset} />
                            <DownloadOptions options={downloadOptions} type={downloadType} info={videoInfo}/>
                        </div>
                    )}
                </main>
                 <footer className="text-center mt-8 text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} YouTube Downloader. Sản phẩm này sử dụng API của YouTube.</p>
                </footer>
            </div>
        </div>
    );
}
