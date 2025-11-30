// Konfigürasyon ve veri yönetimi
class PortfolioApp {
    constructor() {
        this.discordId = "1318282951833681970";
        this.apiUrl = "https://api.rowycik.me/portfolio"; // JSON-Server URL'si
        this.data = null;
        
        // EmailJS konfigürasyonu
        this.emailJSConfig = {
            serviceId: 'service_40g5dcp', // EmailJS service ID'niz
            templateId: 'template_9qbex4p', // EmailJS template ID'niz (Bu eksik görünüyor)
            publicKey: 'q3bha6KqQOXUT0rF3' // EmailJS public key'iniz
        };
        
        this.init();
    }

    // Pop-up bildirim sistemi
    showNotification(message, type = 'info', duration = 5000) {
        // Mevcut bildirimleri kontrol et ve kaldır
        const existingNotifications = document.querySelectorAll('.notification-popup');
        existingNotifications.forEach(notification => notification.remove());

        // Yeni bildirim oluştur
        const notification = document.createElement('div');
        notification.className = `notification-popup ${type}`;
        
        // İkon seç
        let icon = '';
        switch(type) {
            case 'success':
                icon = '✅';
                break;
            case 'error':
                icon = '❌';
                break;
            case 'warning':
                icon = '⚠️';
                break;
            case 'info':
                icon = 'ℹ️';
                break;
            default:
                icon = 'ℹ️';
        }

        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${icon}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;

        // Notification CSS'i yoksa ekle
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification-popup {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: var(--bg-card, rgba(255, 255, 255, 0.1));
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border: 1px solid var(--border, rgba(255, 255, 255, 0.2));
                    border-radius: 12px;
                    padding: 16px 20px;
                    max-width: 400px;
                    min-width: 300px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                    z-index: 10000;
                    animation: slideInRight 0.3s ease-out, fadeOut 0.3s ease-in ${duration - 300}ms forwards;
                    color: var(--text-primary, white);
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
                }
                
                .notification-popup.success {
                    border-left: 4px solid #10b981;
                }
                
                .notification-popup.error {
                    border-left: 4px solid #ef4444;
                }
                
                .notification-popup.warning {
                    border-left: 4px solid #f59e0b;
                }
                
                .notification-popup.info {
                    border-left: 4px solid #3b82f6;
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                
                .notification-icon {
                    font-size: 18px;
                    flex-shrink: 0;
                }
                
                .notification-message {
                    flex: 1;
                    font-size: 14px;
                    line-height: 1.4;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: var(--text-secondary, #a0a0a8);
                    font-size: 20px;
                    cursor: pointer;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 4px;
                    transition: all 0.2s ease;
                    flex-shrink: 0;
                }
                
                .notification-close:hover {
                    background: rgba(255, 255, 255, 0.1);
                    color: var(--text-primary, white);
                }
                
                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(100%) scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0) scale(1);
                    }
                }
                
                @keyframes fadeOut {
                    from {
                        opacity: 1;
                        transform: translateX(0) scale(1);
                    }
                    to {
                        opacity: 0;
                        transform: translateX(100%) scale(0.9);
                    }
                }
                
                @media (max-width: 768px) {
                    .notification-popup {
                        top: 10px;
                        right: 10px;
                        left: 10px;
                        max-width: none;
                        min-width: auto;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Sayfaya ekle
        document.body.appendChild(notification);

        // Belirtilen süre sonra otomatik kaldır
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
    }

    // EmailJS'i başlat
    initEmailJS() {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(this.emailJSConfig.publicKey);
            console.log('EmailJS initialized');
        } else {
            console.warn('EmailJS library not loaded');
        }
    }

    // API'den veri yükle
    async loadData() {
        try {
            const response = await fetch(this.apiUrl);
            if (response.ok) {
                this.data = await response.json();
                return this.data;
            } else {
                throw new Error('API yanıt vermedi');
            }
        } catch (error) {
            console.warn('API\'den veri yüklenemedi, varsayılan veriler kullanılıyor:', error);
            return this.getDefaultData();
        }
    }

    // Veriyi API'ye kaydet
    async saveData() {
        try {
            const response = await fetch(this.apiUrl, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(this.data)
            });
            
            if (response.ok) {
                console.log('Veri başarıyla API\'ye kaydedildi');
                return true;
            } else {
                throw new Error('API\'ye kaydetme başarısız');
            }
        } catch (error) {
            console.error('API\'ye kaydetme hatası:', error);
            // Fallback olarak localStorage kullan
            localStorage.setItem('portfolioData', JSON.stringify(this.data));
            return false;
        }
    }

    // Varsayılan veri yapısı
    getDefaultData() {
        return {
            personalInfo: {
                name: "Rowy",
                title: "Full Stack Developer & UI/UX Designer",
                bio: "",
                aboutDescription: "Hi, my name is Yasin Efe and I'm 20 yo. I started software development 5 year ago with developing Discord bots. And i continued to develop myself in the direction of html and javascript, i still learning new stuff in programming. I'm realizing my big projects right now, i'm a JavaScript, TypeScript, Python, CSS, HTML and Vue developer. he database it usually my uses is \"mongodb\". You can follow me for more information!",
                contactEmail: "contact@rowydev.com",
                discordId: this.discordId
            },
            loveMedia: {
                memories: [],
                photos: []
            },
            projects: [],
            skills: {
                "Frontend": ["HTML", "CSS", "JavaScript", "React"],
                "Backend": ["Node.js", "Python", "PHP"],
                "Database": ["MySQL", "MongoDB"],
            },
            socialLinks: {
                github: "https://github.com/RowyHere",
                spotify: "https://open.spotify.com/user/31zs2vzlyzsc37avl5b5cubrfgt4?si=7611c03a00d94de4",
                instagram: "https://instagram.com/rowycik"
            },
            settings: {
                theme: "dark",
                particlesEnabled: true,
                discordEnabled: true,
                spotifyEnabled: true,
                adminPassword: "loveyou",
                birthday: {
                    day: 1,
                    month: 1
                }
            }
        };
    }

    // Uygulamayı başlat
    async init() {
        this.data = await this.loadData();
        this.initEmailJS();
        this.createParticles();
        this.loadContent();
        this.setupDiscord();
        this.setupEventListeners();
        console.log('Portfolio uygulaması başlatıldı');
    }

    // Admin şifresi
    getAdminPassword() {
        return this.data.settings.adminPassword || 'admin123';
    }

    // Şifreyi güncelleme metodu
    async updateAdminPassword(newPassword) {
        this.data.settings.adminPassword = newPassword;
        await this.saveData();
    }

    // Public methods for admin panel - tümü async oldu
    async updatePersonalInfo(data) {
        this.data.personalInfo = { ...this.data.personalInfo, ...data };
        await this.saveData();
        this.loadContent();
    }

    async addProject(project) {
        project.id = Date.now();
        this.data.projects.push(project);
        await this.saveData();
        this.renderProjects();
    }

    async updateProject(id, project) {
        const index = this.data.projects.findIndex(p => p.id === id);
        if (index !== -1) {
            this.data.projects[index] = { ...this.data.projects[index], ...project };
            await this.saveData();
            this.renderProjects();
        }
    }

    async deleteProject(id) {
        this.data.projects = this.data.projects.filter(p => p.id !== id);
        await this.saveData();
        this.renderProjects();
    }

    async updateSkills(skills) {
        this.data.skills = skills;
        await this.saveData();
        this.renderSkills();
    }

    async updateSocialLinks(links) {
        this.data.socialLinks = { ...this.data.socialLinks, ...links };
        await this.saveData();
        this.loadContent();
    }

    async updateSettings(settings) {
        this.data.settings = { ...this.data.settings, ...settings };
        await this.saveData();
    }

    // İçeriği yükle
    loadContent() {
        const { personalInfo, projects, skills, socialLinks } = this.data;
        
        // Kişisel bilgiler
        document.getElementById('hero-name').textContent = personalInfo.name;
        document.getElementById('hero-title').textContent = personalInfo.title;
        document.getElementById('hero-bio').textContent = personalInfo.bio;
        document.getElementById('about-description').textContent = personalInfo.aboutDescription;
        
        // Sosyal linkler
        document.getElementById('github-link').href = socialLinks.github;
        document.getElementById('spotify-link').href = socialLinks.spotify;
        document.getElementById('instagram-link').href = socialLinks.instagram;
        
        // Projeler
        this.renderProjects();
        
        // Yetenekler
        this.renderSkills();
        
        // Sayfa başlığı
        document.title = personalInfo.name + " - Portfolio";
    }

    // Projeleri render et
    renderProjects() {
        const container = document.getElementById('projects-container');
        if (!container) return;
        container.innerHTML = '';
        
        if (this.data.projects.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px; color: var(--text-secondary);">
                    <p>No projects have been added yet.</p>
                </div>
            `;
            return;
        }

        this.data.projects.forEach((project, index) => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            
            const techTags = project.technologies ? 
                project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('') : '';
            
            projectCard.innerHTML = `
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                ${techTags ? `<div class="project-tech">${techTags}</div>` : ''}
                ${project.url ? `<div style="margin-top: 15px;"><a href="${project.url}" target="_blank" style="color: var(--accent); text-decoration: none;">View Project →</a></div>` : ''}
            `;
            
            container.appendChild(projectCard);
        });
    }

    // Yetenekleri render et
    renderSkills() {
        const container = document.getElementById('skills-container');
        if (!container) return;
        container.innerHTML = '';
        
        Object.entries(this.data.skills).forEach(([category, skillList]) => {
            const skillCard = document.createElement('div');
            skillCard.className = 'skill-category';
            
            skillCard.innerHTML = `
                <h4>${category}</h4>
                <ul class="skill-list">
                    ${skillList.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            `;
            
            container.appendChild(skillCard);
        });
    }

    // Parçacık efekti oluştur
    createParticles() {
        if (!this.data.settings.particlesEnabled) return;
        
        const particles = document.querySelector('.particles');
        if (!particles) return;
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (3 + Math.random() * 3) + 's';
            particles.appendChild(particle);
        }
    }

    // Discord entegrasyonu
    setupDiscord() {
        if (!this.data.settings.discordEnabled) return;
        
        this.updateDiscordPresence();
        setInterval(() => this.updateDiscordPresence(), 5000);
    }

    async updateDiscordPresence() {
        try {
            const response = await fetch(`https://api.lanyard.rest/v1/users/${this.data.personalInfo.discordId}`);
            const data = await response.json();
            
            if (data.success && data.data) {
                this.handleDiscordData(data.data);
            }
        } catch (error) {
            console.error('Discord durumu alınamadı:', error);
            this.setDiscordOffline();
        }
    }

    handleDiscordData(user) {
        // Avatar ve favicon güncelle
        if (user.discord_user && user.discord_user.avatar) {
            const avatarUrl = `https://cdn.discordapp.com/avatars/${user.discord_user.id}/${user.discord_user.avatar}.${user.discord_user.avatar.startsWith("a_") ? "gif" : "png"}?size=128`;
            this.updateFavicon(avatarUrl);
            this.updateDiscordAvatar(avatarUrl);
        }

        // Kullanıcı adı güncelle
        if (user.discord_user) {
            document.getElementById('discord-username').textContent = 
                user.discord_user.display_name || user.discord_user.username;
            
            const discriminator = document.getElementById('discord-discriminator');
            if (user.discord_user.discriminator && user.discord_user.discriminator !== "0") {
                discriminator.textContent = "#" + user.discord_user.discriminator;
            } else {
                discriminator.textContent = "";
            }
        }

        // Durum güncelle
        this.updateDiscordStatus(user.discord_status);
        
        // Aktivite güncelle
        this.updateDiscordActivity(user.activities);
        
        // Spotify güncelle
        this.updateSpotifyStatus(user.spotify);
    }

    updateFavicon(url) {
        document.getElementById('favicon').href = url;
        document.getElementById('apple-touch-icon').href = url;
    }

    updateDiscordAvatar(url) {
        const container = document.getElementById('discord-avatar-container');
        container.innerHTML = `
            <img src="${url}" alt="Discord Avatar" onerror="this.style.display='none'">
        `;
    }

    updateDiscordStatus(status) {
        const statusEl = document.getElementById('discord-status');
        if (statusEl) {
            statusEl.className = `discord-status ${status || 'offline'}`;
        }
    }

    updateDiscordActivity(activities) {
        const activityEl = document.getElementById('discord-activity');
        let activityText = "";

        if (activities && activities.length > 0) {
            const customStatus = activities.find(a => a.type === 4);
            const gameActivity = activities.find(a => a.type === 0);

            if (customStatus && customStatus.state) {
                activityText = customStatus.state;
                if (customStatus.emoji) {
                    if (customStatus.emoji.id) {
                        activityText = `<img src="https://cdn.discordapp.com/emojis/${customStatus.emoji.id}.png" style="width: 16px; height: 16px; vertical-align: middle;"> ${activityText}`;
                    } else {
                        activityText = `${customStatus.emoji.name} ${activityText}`;
                    }
                }
                activityEl.innerHTML = activityText;
                activityEl.className = "presence-activity custom-status";
            } else if (gameActivity) {
                activityText = `Playing ${gameActivity.name}`;
                if (gameActivity.details) {
                    activityText += ` - ${gameActivity.details}`;
                }
                activityEl.textContent = activityText;
                activityEl.className = "presence-activity";
            }
        }

        if (!activityText) {
            activityEl.textContent = "Online";
            activityEl.className = "presence-activity";
        }
    }

    updateSpotifyStatus(spotify) {
        const card = document.getElementById('spotify-card');
        const status = document.getElementById('spotify-status');
        const track = document.getElementById('spotify-track');
        const artist = document.getElementById('spotify-artist');
        const albumContainer = document.getElementById('spotify-album-container');

        if (spotify) {
            card.classList.remove('not-playing');
            status.textContent = "Now Playing";
            track.textContent = spotify.song;
            artist.textContent = `by ${spotify.artist}`;

            if (spotify.album_art_url) {
                albumContainer.innerHTML = `
                    <img src="${spotify.album_art_url}" alt="Album Art">
                    <div class="spotify-playing-icon">
                        <div class="spotify-bars">
                            <div class="spotify-bar"></div>
                            <div class="spotify-bar"></div>
                            <div class="spotify-bar"></div>
                        </div>
                    </div>
                `;
            }
        } else {
            card.classList.add('not-playing');
            status.textContent = "Not Playing";
            track.textContent = "No track playing";
            artist.textContent = "Open Spotify to see what's playing";
            
            albumContainer.innerHTML = `
                <svg viewBox="0 0 24 24" width="30" height="30">
                    <path fill="currentColor" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.563.387-.857.207-2.35-1.434-5.305-1.76-8.786-.963-.335.077-.67-.133-.746-.468-.077-.335.132-.67.467-.746 3.808-.87 7.076-.496 9.713.88.289.18.386.563.21.857v.233zm1.178-2.616c-.225.367-.705.482-1.072.257-2.687-1.652-6.785-2.131-9.965-1.166-.413.127-.848-.104-.973-.517-.125-.413.103-.848.516-.973 3.632-1.102 8.147-.568 11.234 1.328.366.225.48.705.256 1.072l.004-.001zm.105-2.726C14.691 8.814 9.375 8.63 6.296 9.582c-.493.152-1.016-.124-1.168-.618-.153-.494.124-1.017.617-1.17 3.533-1.093 9.392-.883 13.102 1.55.445.29.575.888.285 1.333-.29.446-.888.576-1.333.286l.70-.875z"/>
                </svg>
            `;
        }
    }

    setDiscordOffline() {
        document.getElementById('discord-username').textContent = "Bağlanılamadı";
        document.getElementById('discord-activity').textContent = "Discord durumu alınamıyor";
        document.getElementById('discord-status').className = "discord-status offline";
    }

    // Event listeners
    setupEventListeners() {
        // İletişim formu
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactForm(e));
        }

        // Dock animasyonları
        document.querySelectorAll('.dock-item').forEach(item => {
            item.addEventListener('click', function(e) {
                this.style.transform = "scale(0.95)";
                setTimeout(() => {
                    this.style.transform = "";
                }, 100);
            });
        });

        // Sayfa yüklenme animasyonu
        window.addEventListener('load', () => {
            const dockItems = document.querySelectorAll('.dock-item');
            dockItems.forEach((item, index) => {
                item.style.opacity = "0";
                item.style.transform = "translateY(20px)";
                setTimeout(() => {
                    item.style.transition = "all 0.3s ease";
                    item.style.opacity = "1";
                    item.style.transform = "translateY(0)";
                }, index * 50);
            });
        });
    }

    // Email gönderme fonksiyonu
    async sendEmail(formData) {
        if (typeof emailjs === 'undefined') {
            console.error('EmailJS library not loaded');
            return false;
        }

        try {
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                message: formData.message,
                to_name: this.data.personalInfo.name,
                reply_to: formData.email,
                // Tarihi de ekleyelim
                sent_date: new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })
            };

            const response = await emailjs.send(
                this.emailJSConfig.serviceId,
                this.emailJSConfig.templateId,
                templateParams
            );

            console.log('Email sent successfully:', response);
            return true;
        } catch (error) {
            console.error('Email sending failed:', error);
            return false;
        }
    }

    // Form submit handler - güncellendi
    async handleContactForm(e) {
        e.preventDefault();
        
        const submitBtn = e.target.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        
        // Loading durumu
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        
        const formData = {
            name: document.getElementById('contact-name').value,
            email: document.getElementById('contact-email-input').value,
            message: document.getElementById('contact-message').value
        };

        // Email gönder
        const emailSent = await this.sendEmail(formData);
        
        if (emailSent) {
            // Başarı bildirimi
            this.showNotification(
                'Message sent successfully! I will get back to you soon.',
                'success',
                6000
            );
            // Formu temizle
            document.getElementById('contact-form').reset();
        } else {
            // Hata bildirimi
            this.showNotification(
                'Failed to send message. Please check your EmailJS configuration or try again later.',
                'error',
                8000
            );
        }
        
        // Butonu eski haline getir
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
    }
}

// Sayfa geçişleri
function showPage(pageId, element) {
    const pages = document.querySelectorAll(".page-content");
    pages.forEach(page => page.classList.remove("active"));
    
    const dockItems = document.querySelectorAll(".dock-item");
    dockItems.forEach(item => item.classList.remove("active"));
    
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) selectedPage.classList.add("active");
    if (element) element.classList.add("active");
    
    window.scrollTo({ top: 0, behavior: "smooth" });
    return false;
}

// Global app instance
let portfolioApp;
// Sayfa yüklendiğinde uygulamayı başlat
document.addEventListener('DOMContentLoaded', async () => {
    portfolioApp = new PortfolioApp();
    window.portfolioApp = portfolioApp;
    
    // App hazır olduğunu bildiren event gönder
    const readyEvent = new CustomEvent('portfolioAppReady', {
        detail: window.portfolioApp
    });
    window.dispatchEvent(readyEvent);
});

// Statik dosyaları serve et (CSS, JS, vb.)
app.use(express.static(path.join(__dirname), {
    extensions: ['html', 'htm']
  }));
  
  // .html uzantısını otomatik ekleyen middleware
  app.use((req, res, next) => {
    if (!path.extname(req.path) && req.path !== '/') {
      const htmlPath = path.join(__dirname, req.path + '.html');
      const fs = require('fs');
      if (fs.existsSync(htmlPath)) {
        return res.sendFile(htmlPath);
      }
    }
    next();
  });