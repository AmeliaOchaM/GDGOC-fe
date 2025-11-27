# Deployment Guide - Frontend Menu Chatbot

## 📋 Prerequisites

Sebelum deployment, pastikan:
1. ✅ Backend API sudah running di: `https://penugasan-be-gdgoc.vercel.app/api`
2. ✅ Node.js terinstall (versi 18+)
3. ✅ npm atau yarn terinstall
4. ✅ Git terinstall

## 🚀 Deployment ke Vercel (Recommended)

### Via Vercel CLI

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login ke Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
cd fe-gdgoc
vercel
```

4. **Production Deploy**
```bash
vercel --prod
```

### Via Vercel Dashboard

1. Push kode ke GitHub repository
2. Buka [vercel.com](https://vercel.com)
3. Import repository GitHub Anda
4. Vercel akan otomatis detect Vite project
5. Set environment variables:
   - `VITE_API_URL`: `https://penugasan-be-gdgoc.vercel.app/api`
6. Deploy!

## 🌐 Deployment ke Netlify

### Via Netlify CLI

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login ke Netlify**
```bash
netlify login
```

3. **Build & Deploy**
```bash
cd fe-gdgoc
npm run build
netlify deploy --prod
```

### Via Netlify Dashboard

1. Push kode ke GitHub repository
2. Buka [netlify.com](https://netlify.com)
3. Import repository GitHub Anda
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Set environment variables:
   - `VITE_API_URL`: `https://penugasan-be-gdgoc.vercel.app/api`
6. Deploy!

## 🔧 Environment Variables

Pastikan set environment variable berikut di platform deployment:

```
VITE_API_URL=https://penugasan-be-gdgoc.vercel.app/api
```

## ✅ Testing After Deployment

Setelah deployment berhasil, test fitur-fitur berikut:

1. ✅ Chatbot interface loading
2. ✅ Action buttons berfungsi
3. ✅ List menu dari backend
4. ✅ Create menu baru
5. ✅ Search menu
6. ✅ Generate menu dengan AI
7. ✅ Calculate calories
8. ✅ Get recommendations

## 🐛 Troubleshooting

### CORS Error
Jika mendapat CORS error, pastikan backend sudah set CORS untuk allow origin dari domain frontend Anda.

### API Error
Cek bahwa `VITE_API_URL` di environment variables sudah benar dan backend API accessible.

### Build Error
Pastikan semua dependencies terinstall dengan `npm install`.

## 📝 Post-Deployment Checklist

- [ ] Frontend bisa diakses via URL production
- [ ] API calls ke backend berhasil
- [ ] Semua fitur chatbot berfungsi
- [ ] Form submission working
- [ ] UI responsive di mobile
- [ ] No console errors

## 🔗 Useful Links

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)

## 💡 Tips

1. Gunakan Vercel untuk deployment karena terintegrasi baik dengan Vite
2. Set environment variables dengan benar sebelum deploy
3. Test di local dulu dengan `npm run build && npm run preview`
4. Monitor logs jika ada error setelah deployment

## 📞 Support

Jika ada masalah, cek:
1. Browser console untuk errors
2. Network tab untuk failed API calls
3. Platform deployment logs (Vercel/Netlify)

Good luck with deployment! 🚀
