# Creative Production Karawaci

Web panduan volunteer Service Ministry / Creative Production GMS Karawaci (Supermal Karawaci): jadwal, SOP per posisi, checklist pribadi, panduan umum, dan Tools.

- Tampilan web: `index.html` (dihosting lewat GitHub Pages)
- Data jadwal, nama, alias dan ayat diambil dari Google Sheet lewat Google Apps Script.
- SOP posisi yang tertulis di `sop.md` (sekarang SC dan SD) diambil dari file itu di repo ini. Ubah teksnya, commit, push, selesai.
- SOP posisi lain sementara masih dari sheet. Kalau posisi itu nanti ditulis di `sop.md`, versi sheet-nya otomatis diabaikan.
- Foto panduan dan logo ada di folder `img/`.

## Catatan
- Tema: Auto (ikut device), Light, Dark. Tombolnya di pojok kanan atas.
- Checklist SOP hanya untuk tugas milik orang yang login, dan progresnya tersimpan di browser HP masing-masing.
- Nama tampilan posisi diatur di `NAMA_ROLE` di dalam `index.html`. Posisi yang belum terdaftar tampil sesuai tulisan di sheet.
- Lokasi peta diatur di `VENUE` dan `MAP_EMBED` di dalam `index.html`.
- Halaman Tools masih "Coming soon".
- Link di tab Links diatur di `LINKS` di dalam `index.html`.

## App di HP (PWA)
- Nama app: CPro Karawaci, ikon logo GMS (`img/icons/`), pengaturannya di `manifest.json`.
- `sw.js` menyimpan halaman dan foto supaya app tetap kebuka saat sinyal lemah. Data jadwal dari Apps Script tidak disimpan oleh `sw.js`.
- Setiap rilis baru, naikkan `VERSI` di `sw.js` (misal `cpro-v2`) supaya HP mengambil file terbaru.
- Di Android (Chrome, Samsung Internet) web akan menawarkan tombol Install sendiri. Bisa juga lewat menu, Install app.
- Pasang di iPhone: Safari, tombol Share, Add to Home Screen. Setelah dipasang, login sekali lagi di app.

## Cara edit SOP (`sop.md`)
```
# SC, SD                      <- posisi pemilik langkah. Pisah koma kalau lebih dari satu. "Semua" = semua posisi.
## Persiapan D-Day            <- judul fase (kelompok langkah)
### Judul satu langkah        <- satu langkah di checklist
Teks biasa jadi paragraf.
- Baris yang diawali "- " jadi poin.
link: guide:alat              <- opsional: https://... atau guide:alat / guide:seragam
## Fase khusus {streaming}  <- {streaming} atau {non-streaming} di ujung baris ## / ###: hanya tampil di jenis ibadah itu
```
- Tanpa tanda `{...}` berarti langkah itu muncul di ibadah streaming maupun bukan.
- Web menebak streaming kalau nama ibadah, ruang, atau tim di jadwal mengandung kata "stream". Tebakannya bisa diganti lewat tombol Non-streaming / Streaming di checklist.
- Nama posisi harus persis sama dengan yang ada di jadwal (misal `SC`, `SD`, `Field 1`, `Stage Kiri`, `Tele`).
- Urutan langkah di web sama dengan urutan di file.
- Setelah push, naikkan `VERSI` di `sw.js` hanya kalau file lain (bukan `sop.md`) ikut berubah. `sop.md` selalu diambil versi terbaru.
