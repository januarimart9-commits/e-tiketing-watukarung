# E-Tiketing Pantai Watu Karung — paket Cloudflare

## Isi
- `index.html`: aplikasi input dan cetak thermal 80 mm
- `verifikasi.html`: halaman hasil scan QR
- `functions/api/issue.js`: menerbitkan tiket dan menyimpan setiap tiket ke D1
- `functions/api/verify/[uuid].js`: memeriksa UUID tiket
- `schema.sql`: struktur database

## Penting
Paket ini membutuhkan Cloudflare Pages Functions dan Cloudflare D1. Jangan hanya mengunggah HTML sebagai situs statis biasa, karena endpoint `/api/issue` dan `/api/verify/...` harus berjalan.

## Persiapan Cloudflare
1. Buat database D1 di Cloudflare Dashboard > Storage & databases > D1.
2. Buka Console database, jalankan seluruh isi `schema.sql`.
3. Deploy folder proyek ini sebagai Cloudflare Pages project yang mendukung Functions.
4. Pada Pages project > Settings > Functions > D1 database bindings, tambahkan binding:
   - Variable name: `DB`
   - D1 database: pilih database yang baru dibuat.
5. Redeploy project.

## Alur penggunaan
1. Buka halaman utama aplikasi.
2. Isi jumlah tiket, harga, parkir, dan petugas.
3. Tekan `Cetak Thermal 80 mm`.
4. Server membuat satu UUID format UUID standar untuk setiap tiket, menyimpan setiap tiket ke D1, lalu mencetak QR yang berbeda untuk tiap tiket.
5. Pembeli scan QR. `verifikasi.html` mengambil data berdasarkan UUID dari D1.

## Catatan desain dan operasional
- Satu transaksi dengan jumlah 3 akan menghasilkan 3 UUID dan 3 QR berbeda.
- Nomor seri tiap tiket berbentuk `NOMORTRANSAKSI-01`, `-02`, dan seterusnya.
- QR memuat URL verifikasi dengan UUID, bukan data tiket yang bisa diedit di HP.
- Halaman verifikasi hanya membaca database; tidak ada tombol petugas dan tidak mengubah status tiket.
- Nomor transaksi dibuat server-side agar tidak bergantung pada localStorage browser.
- Jangan menghapus database D1 jika ingin riwayat tiket tetap tersedia.
- Uji cetak dan scan dengan tiket percobaan sebelum dipakai untuk transaksi sungguhan.
