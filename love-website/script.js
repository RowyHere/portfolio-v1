// Discord favicon yükle
async function updateDiscordFavicon() {
    const discordId = "1318282951833681970"; // Discord ID'niz
    try {
        const response = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`);
        const data = await response.json();
        
        if (data.success && data.data && data.data.discord_user && data.data.discord_user.avatar) {
            const avatarUrl = `https://cdn.discordapp.com/avatars/${data.data.discord_user.id}/${data.data.discord_user.avatar}.${data.data.discord_user.avatar.startsWith("a_") ? "gif" : "png"}?size=128`;
            document.getElementById('favicon').href = avatarUrl;
            document.getElementById('apple-touch-icon').href = avatarUrl;
        }
    } catch (error) {
        console.log('Favicon yüklenemedi:', error);
    }
}

// Parçacık efekti oluştur
function createParticles() {
    const particles = document.querySelector('.particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (3 + Math.random() * 3) + 's';
        particles.appendChild(particle);
    }
}

// Sayfa yüklendiğinde parçacıkları oluştur ve favicon'u yükle
createParticles();
updateDiscordFavicon();

// Şifre kontrolü
let correctPassword = '1908'; // Varsayılan şifre

// Sayfa yüklendiğinde auth kontrolü yap
async function checkLoveAuth() {
    // SessionStorage'dan auth kontrolü
    const isAuthenticated = sessionStorage.getItem('loveAuthenticated');
    const authTimestamp = sessionStorage.getItem('loveAuthTimestamp');
    
    // 30 dakika içinde authentication yapıldıysa
    if (isAuthenticated === 'true' && authTimestamp) {
        const timeDiff = Date.now() - parseInt(authTimestamp);
        const thirtyMinutes = 30 * 60 * 1000;
        
        if (timeDiff < thirtyMinutes) {
            // Session geçerli - şifre isteme
            console.log('Session geçerli, kalan süre:', Math.floor((thirtyMinutes - timeDiff) / 60000), 'dakika');
            showLoveContent();
            return;
        } else {
            // Session süresi dolmuş
            console.log('Session süresi dolmuş, yeniden giriş gerekiyor');
            sessionStorage.removeItem('loveAuthenticated');
            sessionStorage.removeItem('loveAuthTimestamp');
        }
    }
    
    // Şifre iste
    await fetchAdminPassword();
    document.getElementById('passwordInput').focus();
}

// API'den admin şifresini al
async function fetchAdminPassword() {
    try {
        const response = await fetch('https://api.rowycik.me/portfolio');
        if (response.ok) {
            const data = await response.json();
            if (data.settings && data.settings.adminPassword) {
                correctPassword = data.settings.adminPassword;
                console.log('Şifre API\'den alındı');
            }
        }
    } catch (error) {
        console.log('API erişilemedi, varsayılan şifre kullanılıyor: 1908');
    }
}

// Şifre kontrolü yap
function checkPassword() {
    const input = document.getElementById('passwordInput');
    const error = document.getElementById('passwordError');
    
    if (input.value === correctPassword) {
        // Doğru şifre - Session oluştur
        sessionStorage.setItem('loveAuthenticated', 'true');
        sessionStorage.setItem('loveAuthTimestamp', Date.now());
        
        console.log('Giriş başarılı! Session 30 dakika geçerli.');
        showLoveContent();
    } else {
        // Yanlış şifre
        error.classList.add('show');
        input.value = '';
        input.classList.add('error');
        
        setTimeout(() => {
            error.classList.remove('show');
            input.classList.remove('error');
        }, 2000);
    }
}

// İçeriği göster
function showLoveContent() {
    const modal = document.getElementById('passwordModal');
    const mainContent = document.getElementById('mainContent');
    const birthdayFooter = document.getElementById('birthdayFooter');
    
    modal.style.display = 'none';
    mainContent.style.display = 'block';
    birthdayFooter.style.display = 'block';
    
    // Medyaları yükle
    loadMedia();
    
    // Doğum günü sayacını başlat
    startBirthdayCountdown();
}

// Enter tuşu ile giriş
document.addEventListener('DOMContentLoaded', () => {
    // Auth kontrolü yap
    checkLoveAuth();
    
    const passwordInput = document.getElementById('passwordInput');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkPassword();
            }
        });
    }
});

// Doğum günü sayacı
async function startBirthdayCountdown() {
    // API'den doğum günü bilgisini al
    let birthdayDay = 1;
    let birthdayMonth = 1;
    
    try {
        const response = await fetch('https://api.rowycik.me/portfolio');
        if (response.ok) {
            const data = await response.json();
            if (data.settings && data.settings.birthday) {
                birthdayDay = data.settings.birthday.day;
                birthdayMonth = data.settings.birthday.month;
                console.log('Doğum günü API\'den alındı:', birthdayDay, '/', birthdayMonth);
            }
        }
    } catch (error) {
        console.log('Doğum günü bilgisi alınamadı, varsayılan kullanılıyor (1 Ocak)');
    }
    
    function updateCountdown() {
        const now = new Date();
        const currentYear = now.getFullYear();
        
        // Bu yılki doğum günü
        let birthday = new Date(currentYear, birthdayMonth - 1, birthdayDay);
        
        // Eğer bu yılki doğum günü geçtiyse, gelecek yılki doğum gününü kullan
        if (now > birthday) {
            birthday = new Date(currentYear + 1, birthdayMonth - 1, birthdayDay);
        }
        
        const diff = birthday - now;
        
        // Doğum günü bugünse
        if (diff < 86400000 && now.getDate() === birthdayDay && now.getMonth() === birthdayMonth - 1) {
            document.getElementById('birthdayMessage').textContent = '🎉 BUGÜN DOĞUM GÜNÜN! 🎉';
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
            return;
        }
        
        // Geri sayımı hesapla
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Güncelle
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
        
        // Mesaj
        const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
        if (totalDays === 0) {
            document.getElementById('birthdayMessage').textContent = 'Doğum günün yarın! 🎂';
        } else if (totalDays <= 7) {
            document.getElementById('birthdayMessage').textContent = `Doğum günün bu hafta! 🎈`;
        } else if (totalDays <= 30) {
            document.getElementById('birthdayMessage').textContent = `Doğum günün bu ay! 🎁`;
        } else {
            const monthName = birthday.toLocaleDateString('tr-TR', { month: 'long', day: 'numeric' });
            document.getElementById('birthdayMessage').textContent = `Doğum günün: ${monthName} 💝`;
        }
    }
    
    // İlk güncelleme
    updateCountdown();
    
    // Her saniye güncelle
    setInterval(updateCountdown, 1000);
    
    // İltifatları başlat
    startCompliments();
}

// Çilek temalı romantik iltifatlar
function startCompliments() {
    const compliments = [
        "🍓 Sen benim çileğimsin, hayatımın en tatlı meyvesi...",
        "🍓 Çilek kadar tatlı, gülüşün kadar güzel...",
        "🍓 Her anımız bir çilek gibi özel ve unutulmaz...",
        "🍓 Seninle her gün çilek kokulu bir bahar günü gibi...",
        "🍓 Gözlerin çilek tarlasındaki güneş gibi parlıyor...",
        "🍓 Sen bir çilek bahçesisin, her yanın güzellik...",
        "🍓 Çilek gibi hem tatlı, hem narinsin...",
        "🍓 Seninle olmak çilek yemek gibi, asla doyamam...",
        "🍓 Her bakışın bir çilek gibi kalbime işliyor...",
        "🍓 Sen benim kalbimin çilek tarlasısın...",
        "🍓 Çilek kadar kırmızı dudakların, gülüşün kadar tatlı...",
        "🍓 Seninle geçen her an çilek kokulu bir hayal gibi...",
        "🍓 Bir çilek gibi hem güzel, hem değerlisin...",
        "🍓 Çilek tarlasında koşmak gibi, seninle her şey eğlenceli...",
        "🍓 Sen taze bir çilek gibi, her gün daha da güzelsin...",
        "🍓 Çilek gibi hem sevimli, hem de vazgeçilmezsin...",
        "🍓 Kalbim senin için çilek gibi kıpkırmızı atıyor...",
        "🍓 Seninle her şey çilek tatlısı gibi nefis...",
        "🍓 Bir çilek bahçesi gibi, sen de benim cennetime dönüştün...",
        "🍓 Çilek gibi nadirsin, özelsin, bir tanesin...",
        "🍓 Gülüşün çilek kokulu bir yaz sabahı gibi ferahlatıyor...",
        "🍓 Sen benim tatlı çileğimsin, hayatımın lezzeti...",
        "🍓 Çilek gibi hem sağlıklısın kalbime, hem tatlısın...",
        "🍓 Her gün seninle çilek toplamak gibi keyifli...",
        "🍓 Bir çilek gibi kırmızı, canlı ve enerjiksin...",
        "🍓 Seninle olmak çilek yemek gibi, tadı damağımda kalıyor...",
        "🍓 Çilek gibi hem narin, hem güçlüsün...",
        "🍓 Sen bir çilek gibi, doğanın en güzel hediyesisin...",
        "🍓 Çilek kadar sevimli, çiçek kadar güzelsin...",
        "🍓 Kalbim senin için çilek tarlası gibi yeşeriyor..."
    ];
    
    let currentIndex = 0;
    const complimentElement = document.getElementById('complimentText');
    
    // İlk iltifatı göster
    function showCompliment() {
        complimentElement.style.opacity = '0';
        
        setTimeout(() => {
            complimentElement.textContent = compliments[currentIndex];
            complimentElement.style.opacity = '1';
            currentIndex = (currentIndex + 1) % compliments.length;
        }, 500);
    }
    
    // İlk gösterim
    setTimeout(() => {
        showCompliment();
    }, 1000);
    
    // Her 8 saniyede bir değiştir
    setInterval(showCompliment, 8000);
}

// Bölüm göster/gizle
function showSection(section) {
    // Tüm bölümleri gizle
    document.querySelectorAll('.content-section').forEach(s => {
        s.classList.remove('active');
    });
    
    // Tüm butonları pasif yap
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Seçili bölümü göster
    document.getElementById(section + '-section').classList.add('active');
    
    // Seçili butonu aktif yap
    event.target.closest('.nav-btn').classList.add('active');
}

// Galeriler
let currentLightboxIndex = 0;
let currentGalleryItems = [];

// API'den medya dosyalarını yükle
async function loadMedia() {
    try {
        // Portfolio API'den loveMedia verisini al
        const apiUrl = 'https://api.rowycik.me/portfolio';
        console.log('API URL:', apiUrl);
        
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('Yüklenen portfolio data:', data);
        
        // loveMedia verisini çek
        const loveMedia = data.loveMedia || { memories: [], photos: [] };
        
        renderGallery('memories', loveMedia.memories || []);
        renderGallery('photos', loveMedia.photos || []);
    } catch (error) {
        console.error('Medya yüklenirken hata:', error);
        console.error('API çağrısı başarısız. JSON Server çalışıyor mu?');
        showEmptyState('memories');
        showEmptyState('photos');
    }
}

// Galeriyi render et
function renderGallery(type, items) {
    const galleryId = type === 'memories' ? 'memories-gallery' : 'photos-gallery';
    const gallery = document.getElementById(galleryId);
    
    if (!items || items.length === 0) {
        showEmptyState(type);
        return;
    }
    
    gallery.innerHTML = '';
    
    // Favorileri önce göster
    const sortedItems = [...items].sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0));
    
    sortedItems.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item' + (item.favorite ? ' favorite-item' : '');
        galleryItem.onclick = () => openLightbox(type, sortedItems.indexOf(item));
        
        // Base64 data varsa onu kullan, yoksa URL kullan
        const mediaSrc = item.data || item.url || '';
        const isVideo = item.type === 'video';
        
        // Tags varsa göster
        const tagsHTML = item.tags && item.tags.length > 0 ? 
            `<div class="item-tags">${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>` : '';
        
        if (isVideo) {
            galleryItem.innerHTML = `
                ${item.favorite ? '<div class="favorite-star">⭐</div>' : ''}
                <video>
                    <source src="${mediaSrc}" type="video/mp4">
                </video>
                <div class="video-indicator">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                    Video
                </div>
                <div class="gallery-item-overlay">
                    <div class="gallery-item-info">
                        <div class="gallery-item-title">${item.title || item.name || 'Untitled'}</div>
                        ${item.date ? `<div class="gallery-item-date">📅 ${item.date}</div>` : ''}
                        ${tagsHTML}
                    </div>
                </div>
            `;
        } else {
            galleryItem.innerHTML = `
                ${item.favorite ? '<div class="favorite-star">⭐</div>' : ''}
                <img src="${mediaSrc}" alt="${item.title || item.name}">
                <div class="gallery-item-overlay">
                    <div class="gallery-item-info">
                        <div class="gallery-item-title">${item.title || item.name || 'Untitled'}</div>
                        ${item.date ? `<div class="gallery-item-date">📅 ${item.date}</div>` : ''}
                        ${tagsHTML}
                    </div>
                </div>
            `;
        }
        
        // Store full item data for lightbox
        galleryItem.dataset.description = item.description || '';
        galleryItem.dataset.message = item.message || '';
        
        gallery.appendChild(galleryItem);
    });
}

// Boş durum göster
function showEmptyState(type) {
    const galleryId = type === 'memories' ? 'memories-gallery' : 'photos-gallery';
    const gallery = document.getElementById(galleryId);
    const title = type === 'memories' ? 'Değerli Anılar' : 'Fotoğraflar';
    
    gallery.innerHTML = `
        <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
            </svg>
            <h3>Henüz ${title} Eklenmemiş</h3>
            <p>Admin panelden (Love Settings sekmesi) fotoğraf veya video ekleyebilirsiniz. 💖</p>
        </div>
    `;
}

// Lightbox aç
function openLightbox(type, index) {
    const items = type === 'memories' ? 
        Array.from(document.querySelectorAll('#memories-gallery .gallery-item')) :
        Array.from(document.querySelectorAll('#photos-gallery .gallery-item'));
    
    currentGalleryItems = items;
    currentLightboxIndex = index;
    
    showLightboxItem();
    updateLightboxProgress();
    
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Lightbox içeriğini göster
function showLightboxItem() {
    const item = currentGalleryItems[currentLightboxIndex];
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxVideo = document.getElementById('lightbox-video');
    
    // Media göster
    const isVideo = item.querySelector('video');
    
    if (isVideo) {
        const videoSrc = item.querySelector('video source').src;
        lightboxImg.style.display = 'none';
        lightboxVideo.style.display = 'block';
        lightboxVideo.src = videoSrc;
        lightboxVideo.load();
    } else {
        const imgSrc = item.querySelector('img').src;
        lightboxVideo.style.display = 'none';
        lightboxImg.style.display = 'block';
        lightboxImg.src = imgSrc;
    }
    
    // Başlık
    const titleElement = item.querySelector('.gallery-item-title');
    const title = titleElement ? titleElement.textContent : '';
    document.getElementById('lightbox-title').textContent = title;
    
    // Favori badge
    const isFavorite = item.classList.contains('favorite-item');
    const favBadge = document.getElementById('lightbox-favorite-badge');
    favBadge.style.display = isFavorite ? 'block' : 'none';
    
    // Tarih
    const dateElement = item.querySelector('.gallery-item-date');
    const dateText = dateElement ? dateElement.textContent : '';
    const dateEl = document.getElementById('lightbox-date');
    if (dateText) {
        dateEl.textContent = dateText;
        dateEl.style.display = 'inline-block';
    } else {
        dateEl.style.display = 'none';
    }
    
    // Counter (3/10 gibi)
    const counter = document.getElementById('lightbox-counter');
    counter.textContent = `${currentLightboxIndex + 1} / ${currentGalleryItems.length}`;
    
    // Tags
    const tagsElement = item.querySelector('.item-tags');
    const tagsSection = document.getElementById('lightbox-tags');
    if (tagsElement) {
        tagsSection.innerHTML = tagsElement.innerHTML;
        tagsSection.style.display = 'block';
    } else {
        tagsSection.style.display = 'none';
    }
    
    // Açıklama
    const desc = item.dataset.description;
    const descSection = document.getElementById('lightbox-description');
    if (desc && desc.trim()) {
        descSection.innerHTML = `<p>${desc}</p>`;
        descSection.style.display = 'block';
    } else {
        descSection.style.display = 'none';
    }
    
    // Özel mesaj
    const msg = item.dataset.message;
    const msgSection = document.getElementById('lightbox-message');
    if (msg && msg.trim()) {
        msgSection.innerHTML = `
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px; font-weight: 600; letter-spacing: 1px;">
                ÖZEL MESAJ
            </div>
            <p style="font-size: 1.1rem; color: var(--strawberry-light); font-weight: 500; line-height: 1.6;">
                ${msg}
            </p>
        `;
        msgSection.style.display = 'block';
    } else {
        msgSection.style.display = 'none';
    }
    
    updateLightboxProgress();
}

// Lightbox navigasyon
function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    
    if (currentLightboxIndex < 0) {
        currentLightboxIndex = currentGalleryItems.length - 1;
    } else if (currentLightboxIndex >= currentGalleryItems.length) {
        currentLightboxIndex = 0;
    }
    
    showLightboxItem();
    updateLightboxProgress();
}

// Progress bar güncelle
function updateLightboxProgress() {
    const progress = ((currentLightboxIndex + 1) / currentGalleryItems.length) * 100;
    const progressBar = document.getElementById('lightbox-progress');
    progressBar.style.setProperty('--progress', progress + '%');
}

// Medya indirme
function downloadMedia() {
    const item = currentGalleryItems[currentLightboxIndex];
    const isVideo = item.querySelector('video');
    const src = isVideo ? item.querySelector('video source').src : item.querySelector('img').src;
    const title = item.querySelector('.gallery-item-title');
    const filename = title ? title.textContent : 'media';
    
    // Download link oluştur
    const a = document.createElement('a');
    a.href = src;
    a.download = filename + (isVideo ? '.mp4' : '.jpg');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Lightbox kapat
function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
    
    const lightboxVideo = document.getElementById('lightbox-video');
    lightboxVideo.pause();
    lightboxVideo.src = '';
}

// Klavye navigasyonu
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    }
});

// ESC tuşu ile lightbox kapat
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const lightbox = document.getElementById('lightbox');
        if (lightbox && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    }
});

// Lightbox backdrop ve boş alan tıklama
document.addEventListener('click', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !lightbox.classList.contains('active')) return;
    
    // Backdrop veya container'a tıklandıysa kapat
    if (e.target.classList.contains('lightbox-backdrop') ||
        e.target.classList.contains('lightbox-container') ||
        e.target.id === 'lightbox') {
        closeLightbox();
    }
}, true);

// Not: loadMedia() artık şifre girildikten sonra çağrılıyor

