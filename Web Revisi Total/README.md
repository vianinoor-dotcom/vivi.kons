# Situs Konseling Devi Nur Oktaviani

Situs statis (HTML, CSS, JS). Tidak perlu build.

## Publish lewat GitHub Pages
1. Buat repositori baru di GitHub (mis. `konseling`), lalu unggah **isi** folder ini (bukan folder induknya). `index.html` harus berada di root repositori.
2. Settings > Pages > Source: **Deploy from a branch** > Branch: `main` / folder `/ (root)` > Save.
3. Tunggu 1 sampai 2 menit. Alamat situs: `https://USERNAME.github.io/NAMA-REPO/`.

## Email pendaftaran (EmailJS)
Konfigurasi ada di bagian atas `script.js` (`EMAILJS_CONFIG`). Pastikan di https://dashboard.emailjs.com/:
- **Email Services**: layanan `service_314bm5r` berstatus Connected.
- **Email Templates** `template_iegh9n8`:
  - kolom **To Email** = `vianinoor@gmail.com` (atau `{{to_email}}`)
  - **Subject** = `{{subject}}`
  - isi pesan memakai `{{message}}` (sudah memuat seluruh data), atau variabel terpisah: `{{nama}} {{kelas}} {{layanan}} {{tanggal}} {{jam}} {{whatsapp}} {{bidang}} {{jumlah_anggota}} {{anggota_lain}} {{cerita}}`
- **Account > Security**: isi *Allowed Origins* dengan `USERNAME.github.io` supaya Public Key tidak bisa dipakai dari situs lain.

Bila pengiriman otomatis gagal, formulir menampilkan tombol cadangan "Buka email untuk mengirim" dan "Salin isi pendaftaran". Data tidak hilang.

## Mengganti email konselor
Ubah `EMAIL` di `script.js`, lalu ganti `vianinoor@gmail.com` pada tautan `mailto:` di keempat file HTML.
