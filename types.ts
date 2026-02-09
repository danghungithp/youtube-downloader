export interface VideoInfo {
    id: string;
    title: string;
    author: string;
    thumbnailUrl: string;
    duration: string;
}

export interface DownloadOption {
    itag: number;
    quality: string;
    format: 'MP4' | 'MP3';
    size: string;
    type: 'video' | 'audio';
}
