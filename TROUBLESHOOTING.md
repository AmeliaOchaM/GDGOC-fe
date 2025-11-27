# Troubleshooting Guide - Frontend Menu Chatbot

## ❌ Masalah Umum dan Solusinya

### 1. Tidak Bisa POST Menu Baru

#### Masalah:
Error saat menambahkan menu baru via form "Tambah Menu"

#### Penyebab:
- Format data `ingredients` tidak sesuai
- Backend mengharapkan array, bukan string

#### Solusi:
✅ **Sudah diperbaiki!** Form sekarang otomatis mengkonversi input ingredients (dipisah koma) menjadi array.

**Cara menggunakan:**
```
Input: "Nasi, ayam, telur, kecap"
Akan dikirim sebagai: ["Nasi", "ayam", "telur", "kecap"]
```

#### Testing:
1. Klik "Tambah Menu"
2. Isi semua field yang required (*)
3. Untuk ingredients, pisahkan dengan koma: `nasi, ayam, telur`
4. Submit form
5. Jika berhasil, akan muncul success message dan menu yang baru dibuat

---

### 2. CORS Error

#### Masalah:
```
Access to XMLHttpRequest has been blocked by CORS policy
```

#### Solusi:
- Pastikan backend sudah enable CORS untuk domain frontend Anda
- Cek file backend: `src/index.js` atau `api/index.js`
- Pastikan ada middleware CORS yang allow origin frontend

**Backend code yang benar:**
```javascript
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:5173', 'https://your-frontend.vercel.app'],
  credentials: true
}));
```

---

### 3. API URL Tidak Terbaca

#### Masalah:
API calls gagal karena URL undefined

#### Solusi:
1. Cek file `.env`:
```bash
VITE_API_URL=https://penugasan-be-gdgoc.vercel.app/api
```

2. Restart dev server setelah mengubah `.env`:
```bash
npm run dev
```

3. Untuk production, set environment variable di platform deployment (Vercel/Netlify)

---

### 4. Form Tidak Muncul

#### Masalah:
Setelah klik action button, form tidak muncul

#### Solusi:
1. Cek browser console untuk error
2. Refresh halaman
3. Clear browser cache
4. Pastikan semua dependencies terinstall: `npm install`

---

### 5. Data Tidak Muncul

#### Masalah:
List menu atau data lain tidak ditampilkan

#### Solusi:
1. Cek network tab di browser DevTools
2. Lihat response dari API
3. Pastikan backend API running dan accessible
4. Test API dengan curl:
```bash
curl https://penugasan-be-gdgoc.vercel.app/api/menu
```

---

### 6. Generate AI Tidak Bekerja

#### Masalah:
Generate menu dengan AI gagal atau timeout

#### Penyebab:
- GEMINI_API_KEY tidak valid di backend
- API Gemini sedang down
- Request timeout

#### Solusi:
1. Cek backend environment variables
2. Pastikan GEMINI_API_KEY valid
3. Coba lagi dengan prompt yang lebih sederhana
4. Kurangi jumlah count (misal dari 10 jadi 3)

---

### 7. Build Error

#### Masalah:
```
npm run build
Error: ...
```

#### Solusi:
1. Hapus `node_modules` dan install ulang:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

2. Cek versi Node.js (minimal 18):
```bash
node --version
```

---

### 8. Deploy Gagal di Vercel/Netlify

#### Masalah:
Deployment failed

#### Solusi:

**Vercel:**
1. Pastikan build command: `npm run build`
2. Output directory: `dist`
3. Set environment variable: `VITE_API_URL`
4. Framework preset: `Vite`

**Netlify:**
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Set environment variable di Settings > Environment

---

## 🔍 Debugging Tips

### 1. Cek Browser Console
```javascript
// Buka browser console (F12)
// Cek error messages
// Lihat network requests
```

### 2. Cek Network Tab
- Buka DevTools (F12) > Network
- Filter by XHR/Fetch
- Lihat request/response API
- Cek status code (200, 400, 500, dll)

### 3. Cek API Response
```bash
# Test backend API langsung
curl -X GET https://penugasan-be-gdgoc.vercel.app/api/menu

# Test POST menu
curl -X POST https://penugasan-be-gdgoc.vercel.app/api/menu \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Menu",
    "category": "Makanan Berat",
    "price": 25000,
    "calories": 500,
    "description": "Test",
    "ingredients": ["nasi", "ayam"]
  }'
```

### 4. Log di Console
Tambahkan console.log untuk debugging:
```javascript
console.log('Form data:', data);
console.log('API response:', response);
console.log('Error:', error);
```

---

## 📋 Checklist Sebelum Deploy

- [ ] Build berhasil (`npm run build`)
- [ ] Tidak ada error di console
- [ ] API URL sudah benar di `.env`
- [ ] Semua fitur tested di local
- [ ] Backend API accessible dari internet
- [ ] Environment variables di-set di platform deployment

---

## 🆘 Masih Bermasalah?

1. **Cek Backend Logs**
   - Vercel: Dashboard > Logs
   - Check error messages

2. **Cek Frontend Console**
   - Browser DevTools (F12)
   - Console tab untuk errors
   - Network tab untuk failed requests

3. **Test API Secara Manual**
   ```bash
   # Health check
   curl https://penugasan-be-gdgoc.vercel.app/api/health
   
   # List menus
   curl https://penugasan-be-gdgoc.vercel.app/api/menu
   ```

4. **Rebuild dan Redeploy**
   ```bash
   npm run build
   vercel --prod
   ```

---

## ✅ Perubahan yang Sudah Dilakukan

### Fix untuk POST Menu Baru:

**FormComponents.jsx:**
- ✅ Mengkonversi string ingredients menjadi array
- ✅ Split by comma dan trim whitespace
- ✅ Filter empty strings
- ✅ Format data sesuai backend expectations

**App.jsx:**
- ✅ Tambah error handling yang lebih detail
- ✅ Log error ke console untuk debugging
- ✅ Tampilkan menu yang baru dibuat setelah success
- ✅ Tampilkan error message yang lebih informatif

**Form UI:**
- ✅ Tambah helper text untuk format ingredients
- ✅ Update placeholder dengan contoh yang jelas

---

## 📞 Contact Support

Jika masih mengalami masalah:
1. Screenshot error message
2. Copy paste error dari console
3. Jelaskan langkah-langkah yang sudah dilakukan
4. Share URL deployment jika sudah deploy

Happy coding! 🚀
