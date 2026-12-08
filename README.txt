CARA MENJALANKAN
1. Ekstrak folder ini, buka terminal di dalamnya.
2. Jalankan:  python -m http.server 8080   (atau: npx serve)
3. Buka http://localhost:8080 di Chrome/Edge -> izinkan kamera -> "Mulai pantau".
4. Klik "Pasang aplikasi" (atau ikon install di address bar) untuk jadi PWA.

Di HP: PWA & kamera WAJIB lewat HTTPS. Deploy folder ini ke hosting statis
(Netlify, Vercel, Cloudflare Pages, GitHub Pages) lalu buka URL-nya.
Pemakaian pertama butuh internet (unduh model MediaPipe ~4MB); setelah itu di-cache.
