const express = require('express');
const cors = require('cors');
const ytdl = require('ytdl-core');

const app = express();
const PORT = 4000;

app.use(cors());

// Endpoint to get video information
app.get('/api/info', async (req, res) => {
    const { url } = req.query;
    if (!url || !ytdl.validateURL(url)) {
        return res.status(400).json({ error: "URL không hợp lệ. Vui lòng nhập một URL YouTube hợp lệ." });
    }

    try {
        const info = await ytdl.getInfo(url);
        const { videoDetails } = info;

        const videoInfo = {
            id: videoDetails.videoId,
            title: videoDetails.title,
            author: videoDetails.author.name,
            thumbnailUrl: videoDetails.thumbnails[videoDetails.thumbnails.length - 1].url, // Get highest quality thumbnail
            duration: new Date(videoDetails.lengthSeconds * 1000).toISOString().substr(11, 8),
        };

        const downloadOptions = [];
        
        // Add video + audio formats
        const videoFormats = ytdl.filterFormats(info.formats, 'videoandaudio');
        videoFormats.forEach(format => {
            if (format.qualityLabel && format.container === 'mp4') {
                downloadOptions.push({
                    itag: format.itag,
                    quality: format.qualityLabel,
                    format: 'MP4',
                    size: format.contentLength ? (format.contentLength / 1024 / 1024).toFixed(2) + ' MB' : 'N/A',
                    type: 'video',
                });
            }
        });

        // Add audio only formats
        const audioFormats = ytdl.filterFormats(info.formats, 'audioonly');
        if (audioFormats.length > 0) {
            // Get the best audio format
            const bestAudio = audioFormats.sort((a, b) => b.audioBitrate - a.audioBitrate)[0];
             downloadOptions.push({
                itag: bestAudio.itag,
                quality: `${bestAudio.audioBitrate}kbps`,
                format: 'MP3', // We'll label it as MP3 for simplicity, though the container is likely mp4/webm
                size: bestAudio.contentLength ? (bestAudio.contentLength / 1024 / 1024).toFixed(2) + ' MB' : 'N/A',
                type: 'audio',
             });
        }
        
        // Remove duplicate qualities
        const uniqueOptions = Array.from(new Map(downloadOptions.map(item => [item.quality, item])).values());


        res.json({ videoInfo, downloadOptions: uniqueOptions });

    } catch (error) {
        console.error("Error fetching video info:", error);
        res.status(500).json({ error: "Không thể lấy thông tin video. Vui lòng thử lại." });
    }
});

// Endpoint to download the video/audio
app.get('/api/download', async (req, res) => {
    const { videoId, itag, title, format } = req.query;

    if (!videoId || !itag) {
        return res.status(400).json({ error: "Thiếu Video ID hoặc itag." });
    }

    try {
        const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
        
        // Sanitize filename
        const sanitizedTitle = title.replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '_');
        const filename = `${sanitizedTitle}.${format.toLowerCase()}`;
        
        res.header('Content-Disposition', `attachment; filename="${filename}"`);
        
        ytdl(videoUrl, {
            filter: format => format.itag == itag,
        }).pipe(res);

    } catch (error) {
        console.error("Error downloading video:", error);
        res.status(500).json({ error: "Tải video thất bại. Vui lòng thử lại." });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
    console.log('To start:');
    console.log('1. Run "npm install" in your terminal.');
    console.log('2. Then run "node server.js".');
});
