# Menu Chatbot Frontend

Frontend application untuk Menu Management System dengan interface chatbot yang interaktif.

## 🚀 Fitur

- **Chatbot Interface**: User interface berbasis chatbot yang mudah digunakan
- **Menu Management**: CRUD operations untuk menu
- **Auto Generate Menu**: Generate menu menggunakan AI (Gemini)
- **Calorie Calculator**: Hitung kalori dan dapatkan rekomendasi olahraga
- **Menu Recommendations**: Dapatkan rekomendasi menu berdasarkan preferensi
- **Search & Filter**: Cari menu dengan berbagai filter
- **Statistics**: Lihat statistik dan riwayat

## 🛠️ Tech Stack

- **React** - UI Library
- **Vite** - Build Tool
- **Axios** - HTTP Client
- **Lucide React** - Icons
- **CSS3** - Styling

## 📦 Instalasi

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env dan sesuaikan VITE_API_URL dengan backend URL Anda

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Environment Variables

```env
VITE_API_URL=https://penugasan-be-gdgoc.vercel.app/api
```

## 📱 Cara Penggunaan

1. **Buka aplikasi** - Anda akan disambut dengan tampilan chatbot
2. **Pilih aksi** - Klik tombol aksi atau ketik perintah di chat
3. **Isi form** - Lengkapi form yang muncul untuk setiap aksi
4. **Lihat hasil** - Hasil akan ditampilkan di chatbot

### Perintah yang Tersedia:

- `lihat menu` - Menampilkan semua menu
- `tambah menu` - Tambah menu baru
- `cari menu` - Cari menu dengan filter
- `generate ai` - Generate menu dengan AI
- `hitung kalori` - Hitung kalori dan rekomendasi olahraga
- `rekomendasi` - Dapatkan rekomendasi menu
- `statistik` - Lihat statistik
- `riwayat` - Lihat riwayat aktivitas

## 🚀 Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Production deployment
netlify deploy --prod
```

## 📝 API Endpoints yang Digunakan

- `GET /menu` - Get all menus
- `POST /menu` - Create menu
- `GET /menu/search` - Search menus
- `POST /menu/auto-generate` - Generate menu with AI
- `POST /menu/calculate-calories` - Calculate calories
- `POST /menu/recommendations` - Get recommendations

## 👥 Author

GDGOC Team
