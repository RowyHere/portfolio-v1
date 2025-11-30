const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3002; // API için ayrı port

// Middleware
app.use(cors());
app.use(express.json());

// Static dosyalar
app.use(express.static(__dirname)); // love-website klasörü
app.use(express.static(path.join(__dirname, '..'))); // Ana klasör (mylove.html için)
app.use('/love-website', express.static(__dirname)); // CSS/JS için
app.use('/precious-memories', express.static(path.join(__dirname, 'precious-memories')));
app.use('/photos-videos', express.static(path.join(__dirname, 'photos-videos')));

// Desteklenen medya formatları
const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg'];
const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi'];

// Klasördeki medya dosyalarını oku
function getMediaFiles(directory) {
    const dirPath = path.join(__dirname, directory);
    
    // Klasör yoksa oluştur
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        return [];
    }
    
    try {
        const files = fs.readdirSync(dirPath);
        const mediaFiles = [];
        
        files.forEach(file => {
            const ext = path.extname(file).toLowerCase();
            const filePath = path.join(dirPath, file);
            const stats = fs.statSync(filePath);
            
            // Sadece dosyaları al (klasörleri değil)
            if (stats.isFile()) {
                let type = null;
                
                if (imageExtensions.includes(ext)) {
                    type = 'image';
                } else if (videoExtensions.includes(ext)) {
                    type = 'video';
                }
                
                if (type) {
                    mediaFiles.push({
                        name: path.parse(file).name,
                        filename: file,
                        type: type,
                        url: `/love-website/${directory}/${file}`,
                        size: stats.size,
                        created: stats.birthtime
                    });
                }
            }
        });
        
        // Tarihe göre sırala (en yeniler en üstte)
        mediaFiles.sort((a, b) => b.created - a.created);
        
        return mediaFiles;
    } catch (error) {
        console.error(`Klasör okuma hatası (${directory}):`, error);
        return [];
    }
}

// API endpoint - Tüm medyaları getir
app.get('/api/media', (req, res) => {
    const memories = getMediaFiles('precious-memories');
    const photos = getMediaFiles('photos-videos');
    
    res.json({
        success: true,
        memories: memories,
        photos: photos,
        counts: {
            memories: memories.length,
            photos: photos.length,
            total: memories.length + photos.length
        }
    });
});

// API endpoint - Sadece anılar
app.get('/api/media/memories', (req, res) => {
    const memories = getMediaFiles('precious-memories');
    res.json({
        success: true,
        data: memories,
        count: memories.length
    });
});

// API endpoint - Sadece fotoğraflar
app.get('/api/media/photos', (req, res) => {
    const photos = getMediaFiles('photos-videos');
    res.json({
        success: true,
        data: photos,
        count: photos.length
    });
});

// Ana sayfa
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'mylove.html'));
});

// Server'ı başlat
app.listen(PORT, () => {
    console.log(`\n💖 Love Website API Server Başlatıldı! 💖`);
    console.log(`\n📡 API Port: ${PORT}`);
    console.log(`   API Endpoint: https://rowycik.me:${PORT}/api/media`);
    console.log(`\n🌐 Website:`);
    console.log(`   https://rowycik.me/mylove.html`);
    console.log(`   (http-server port 80'de çalışıyor olmalı)`);
    console.log(`\n📁 Medya Klasörleri:`);
    console.log(`   - love-website/precious-memories/ (Değerli Anılarımız)`);
    console.log(`   - love-website/photos-videos/ (Fotoğraflarımız)`);
    console.log(`\n✨ Fotoğraf/video eklemek için yukarıdaki klasörlere dosya atın!`);
    console.log(`   Desteklenen formatlar:`);
    console.log(`   📸 Resim: jpg, jpeg, png, gif, webp, bmp, svg`);
    console.log(`   🎥 Video: mp4, webm, ogg, mov, avi\n`);
});

