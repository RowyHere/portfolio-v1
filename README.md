# Portfolio Website

Modern, responsive portfolio website with Discord and Spotify integration, admin panel, and love website features.

## 🌟 Features / Özellikler

- **Modern UI/UX** - Glassmorphism design with smooth animations
- **Discord Integration** - Real-time Discord presence via Lanyard API
- **Spotify Integration** - Currently playing track display
- **Admin Panel** - Content management system
- **Contact Form** - EmailJS integration for contact messages
- **Love Website** - Special section for memories and photos
- **Responsive Design** - Works on all devices

---

# 📋 Table of Contents / İçindekiler

- [English](#english)
- [Türkçe](#türkçe)

---

# English

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio-v1.git
   cd portfolio-v1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   This will install:
   - `json-server` - REST API for portfolio data
   - `concurrently` - Run multiple commands simultaneously
   - `http-server` - Static file server
   - `express` - Web server for love website
   - `cors` - CORS middleware

3. **Configure the project**

   Edit `db.json` to customize your portfolio data:
   ```json
   {
     "portfolio": {
       "personalInfo": {
         "name": "Your Name",
         "title": "Your Title",
         "bio": "Your bio",
         "discordId": "your-discord-id"
       },
       "socialLinks": {
         "github": "https://github.com/yourusername",
         "spotify": "your-spotify-link",
         "instagram": "your-instagram-link"
       }
     }
   }
   ```

   Update `js/app.js` with your configuration:
   - Discord ID
   - API URL (if using custom backend)
   - EmailJS credentials (serviceId, templateId, publicKey)

### Running the Project

#### Option 1: Run Everything (Portfolio + Love Website)
```bash
npm start
```

This will start:
- JSON Server on port `3001` (API)
- HTTP Server on port `80` (Main website)
- Love Website Server on port `3002`

#### Option 2: Run Only Portfolio
```bash
npm run portfolio
```

This will start:
- JSON Server on port `3001`
- HTTP Server on port `80`

#### Option 3: Run Only Love Website
```bash
npm run love
```

This will start:
- Love Website Server on port `3002`

### Access the Website

- **Main Portfolio**: `http://localhost:80` or `http://localhost`
- **Admin Panel**: `http://localhost:80/admin.html`
- **Love Website**: `http://localhost:3002` or `http://localhost:80/mylove.html`
- **API Endpoint**: `http://localhost:3001/portfolio`

### Configuration

#### EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Update the credentials in `js/app.js`:
   ```javascript
   this.emailJSConfig = {
       serviceId: 'your-service-id',
       templateId: 'your-template-id',
       publicKey: 'your-public-key'
   };
   ```

#### Discord Integration

1. Join the [Lanyard Discord Server](https://discord.gg/lanyard)
2. Get your Discord User ID
3. Update `discordId` in `db.json` and `js/app.js`

#### Admin Panel

- Default password is set in `db.json` under `settings.adminPassword`
- Access via the admin icon in the dock or directly at `/admin.html`

### Project Structure

```
portfolio-v1/
├── index.html          # Main portfolio page
├── admin.html          # Admin panel
├── mylove.html         # Love website page
├── heart.html          # Heart animation page
├── db.json             # Portfolio data (JSON database)
├── package.json        # Dependencies and scripts
├── js/
│   └── app.js          # Main application logic
├── love-website/
│   ├── server.js       # Express server for love website
│   ├── script.js       # Love website client script
│   ├── style.css       # Love website styles
│   ├── precious-memories/  # Memory photos/videos
│   └── photos-videos/      # General photos/videos
└── heart-apps/
    ├── script.js       # Heart animation script
    └── style.css       # Heart animation styles
```

### Technologies Used

- **Frontend:**
  - HTML5, CSS3, JavaScript (Vanilla)
  - EmailJS for contact form
  - Lanyard API for Discord/Spotify presence

- **Backend:**
  - Node.js
  - Express.js
  - JSON Server
  - http-server

### Troubleshooting

**Port 80 already in use:**
- Change the port in `package.json` scripts (e.g., `-p 8080`)
- Update API URL in `js/app.js` if needed

**CORS errors:**
- Ensure JSON Server is running
- Check API URL configuration

**EmailJS not working:**
- Verify service ID, template ID, and public key
- Check EmailJS dashboard for errors

**Discord/Spotify not showing:**
- Make sure you're in the Lanyard Discord server
- Verify Discord ID is correct
- Check browser console for errors

---

# Türkçe

## 🚀 Başlangıç

### Gereksinimler

Başlamadan önce, aşağıdakilerin yüklü olduğundan emin olun:

- **Node.js** (v14 veya üzeri) - [İndir](https://nodejs.org/)
- **npm** (Node.js ile birlikte gelir) veya **yarn**

### Kurulum

1. **Depoyu klonlayın**
   ```bash
   git clone https://github.com/kullaniciadi/portfolio-v1.git
   cd portfolio-v1
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

   Bu şunları yükleyecektir:
   - `json-server` - Portfolio verileri için REST API
   - `concurrently` - Birden fazla komutu aynı anda çalıştırma
   - `http-server` - Statik dosya sunucusu
   - `express` - Love website için web sunucusu
   - `cors` - CORS middleware

3. **Projeyi yapılandırın**

   `db.json` dosyasını düzenleyerek portfolio verilerinizi özelleştirin:
   ```json
   {
     "portfolio": {
       "personalInfo": {
         "name": "Adınız",
         "title": "Ünvanınız",
         "bio": "Biyografiniz",
         "discordId": "discord-id-niz"
       },
       "socialLinks": {
         "github": "https://github.com/kullaniciadi",
         "spotify": "spotify-linkiniz",
         "instagram": "instagram-linkiniz"
       }
     }
   }
   ```

   `js/app.js` dosyasındaki yapılandırmayı güncelleyin:
   - Discord ID
   - API URL (özel backend kullanıyorsanız)
   - EmailJS kimlik bilgileri (serviceId, templateId, publicKey)

### Projeyi Çalıştırma

#### Seçenek 1: Her Şeyi Çalıştır (Portfolio + Love Website)
```bash
npm start
```

Bu şunları başlatacaktır:
- JSON Server port `3001`'de (API)
- HTTP Server port `80`'de (Ana website)
- Love Website Server port `3002`'de

#### Seçenek 2: Sadece Portfolio
```bash
npm run portfolio
```

Bu şunları başlatacaktır:
- JSON Server port `3001`'de
- HTTP Server port `80`'de

#### Seçenek 3: Sadece Love Website
```bash
npm run love
```

Bu şunları başlatacaktır:
- Love Website Server port `3002`'de

### Website'e Erişim

- **Ana Portfolio**: `http://localhost:80` veya `http://localhost`
- **Admin Paneli**: `http://localhost:80/admin.html`
- **Love Website**: `http://localhost:3002` veya `http://localhost:80/mylove.html`
- **API Endpoint**: `http://localhost:3001/portfolio`

### Yapılandırma

#### EmailJS Kurulumu

1. [EmailJS](https://www.emailjs.com/) adresinde bir hesap oluşturun
2. Bir servis ve şablon oluşturun
3. `js/app.js` dosyasındaki kimlik bilgilerini güncelleyin:
   ```javascript
   this.emailJSConfig = {
       serviceId: 'servis-id-niz',
       templateId: 'sablon-id-niz',
       publicKey: 'public-key-niz'
   };
   ```

#### Discord Entegrasyonu

1. [Lanyard Discord Sunucusu](https://discord.gg/lanyard)'na katılın
2. Discord Kullanıcı ID'nizi alın
3. `db.json` ve `js/app.js` dosyalarındaki `discordId`'yi güncelleyin

#### Admin Paneli

- Varsayılan şifre `db.json` dosyasında `settings.adminPassword` altında ayarlanmıştır
- Dock'taki admin ikonu üzerinden veya doğrudan `/admin.html` adresinden erişin

### Proje Yapısı

```
portfolio-v1/
├── index.html          # Ana portfolio sayfası
├── admin.html          # Admin paneli
├── mylove.html         # Love website sayfası
├── heart.html          # Kalp animasyonu sayfası
├── db.json             # Portfolio verileri (JSON veritabanı)
├── package.json        # Bağımlılıklar ve scriptler
├── js/
│   └── app.js          # Ana uygulama mantığı
├── love-website/
│   ├── server.js       # Love website için Express sunucusu
│   ├── script.js       # Love website istemci scripti
│   ├── style.css       # Love website stilleri
│   ├── precious-memories/  # Anı fotoğrafları/videoları
│   └── photos-videos/      # Genel fotoğraflar/videolar
└── heart-apps/
    ├── script.js       # Kalp animasyonu scripti
    └── style.css       # Kalp animasyonu stilleri
```

### Kullanılan Teknolojiler

- **Frontend:**
  - HTML5, CSS3, JavaScript (Vanilla)
  - EmailJS (iletişim formu için)
  - Lanyard API (Discord/Spotify presence için)

- **Backend:**
  - Node.js
  - Express.js
  - JSON Server
  - http-server

### Sorun Giderme

**Port 80 zaten kullanımda:**
- `package.json` scriptlerindeki portu değiştirin (örn: `-p 8080`)
- Gerekirse `js/app.js` dosyasındaki API URL'ini güncelleyin

**CORS hataları:**
- JSON Server'ın çalıştığından emin olun
- API URL yapılandırmasını kontrol edin

**EmailJS çalışmıyor:**
- Servis ID, şablon ID ve public key'i doğrulayın
- EmailJS dashboard'unda hataları kontrol edin

**Discord/Spotify görünmüyor:**
- Lanyard Discord sunucusunda olduğunuzdan emin olun
- Discord ID'nin doğru olduğunu doğrulayın
- Tarayıcı konsolunda hataları kontrol edin

---

## 📝 License / Lisans

This project is open source and available under the [MIT License](LICENSE).

Bu proje açık kaynaklıdır ve [MIT Lisansı](LICENSE) altında mevcuttur.

## 👤 Author / Yazar

**Rowy (Efe)**

- GitHub: [@RowyHere](https://github.com/RowyHere)
- Instagram: [@rowycik](https://instagram.com/rowycik)

---

## 🙏 Acknowledgments / Teşekkürler

- [Lanyard](https://github.com/Phineas/lanyard) - Discord/Spotify presence API
- [EmailJS](https://www.emailjs.com/) - Email service
- [JSON Server](https://github.com/typicode/json-server) - REST API

---

**Note / Not:** Make sure to update all placeholder values (Discord ID, EmailJS credentials, social links, etc.) before deploying to production.

**Not:** Üretim ortamına dağıtmadan önce tüm placeholder değerleri (Discord ID, EmailJS kimlik bilgileri, sosyal medya linkleri, vb.) güncellediğinizden emin olun.

