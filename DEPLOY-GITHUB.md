# Push ke GitHub

Jalankan di terminal dari folder project (`/Users/Dev/moltoc`).

## 1. Init Git & commit pertama

```bash
cd /Users/Dev/moltoc

git init
git add .
git commit -m "Initial commit: MILTIC landing page"
```

## 2. Buat repo di GitHub

1. Buka https://github.com/new
2. **Repository name:** misalnya `miltoc` atau `miltoc-landing`
3. Pilih **Public**
4. **Jangan** centang "Add a README" (repo sudah ada isinya)
5. Klik **Create repository**

## 3. Tambah remote & push

Di halaman repo baru, GitHub kasih contoh perintah. Atau pakai ini (ganti `USERNAME` dan `REPO` dengan punya kamu):

```bash
git remote add origin https://github.com/USERNAME/REPO.git
git branch -M main
git push -u origin main
```

Contoh kalau username GitHub kamu `johndoe` dan repo namanya `miltoc`:

```bash
git remote add origin https://github.com/johndoe/miltoc.git
git branch -M main
git push -u origin main
```

Selesai. Kode akan ada di GitHub. Kalau mau deploy jadi situs (GitHub Pages / Vercel), bisa lanjut dari sana.
