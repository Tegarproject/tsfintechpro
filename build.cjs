// Hanya berkas publik yang disebutkan di sini boleh masuk ke hasil build.
const fs = require('node:fs');
const path = require('node:path');
const files = [
  'index.html', 'IDT.png', 'styles.css', 'javascript.js', 'pratinjau-idt.png',
  'sertifikasi-pencapaian.html', 'sertifikasi/galeri.css', 'sertifikasi/galeri.js',
  'sertifikasi/sertifikat-awareness.jpg', 'sertifikasi/sertifikat-hustler.jpg',
  'sertifikasi/final-bersama.jpg', 'sertifikasi/final-panggung.jpg', 'sertifikasi/final-peserta.jpg',
  'sertifikasi/final-ruangan.jpg', 'sertifikasi/final-potret.jpg',
  'proyek.css', 'analisis-data-python.html', 'migrasi-integrasi-sistem-keuangan.html',
  'pengembangan-aplikasi-android.html', 'android/galeri.css', 'android/galeri.js',
  'android/tempoharian-sambutan.png', 'android/tempoharian-jadwal.png',
  'android/tempoharian-aktivitas.png', 'android/ruangdana-beranda.png',
  'android/ruangdana-histori.png', 'android/ruangdana-aset.png',
  'gumroad.js', 'produk.css', 'pratinjau.js',
  'analisis-roi/index.html', 'analisis-roi/produk.css', 'analisis-roi/bandingkan.png',
  'ts-cashflow-optimization/index.html', 'ts-cashflow-optimization/ringkasan.png',
  'ts-finance-dashboard-e-commerce/index.html', 'ts-finance-dashboard-e-commerce/dashboard.png'
];
const output = path.join(__dirname, 'dist');

// Tolak berkas tambahan dan tautan simbolik pada build ulang tanpa menghapusnya.
function validate(directory, prefix = '') {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory() && files.some(file => file.startsWith(name + '/'))) {
      validate(path.join(directory, entry.name), name + '/');
    } else if (!entry.isFile() || !files.includes(name)) {
      throw new Error('Berkas di luar daftar publik dalam dist/ ' + name);
    }
  }
}
if (fs.existsSync(output)) {
  if (!fs.lstatSync(output).isDirectory()) throw new Error('Periksa direktori dist');
  validate(output);
}
for (const file of files) {
  const target = path.join(output, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(__dirname, file), target);
}
console.log(files.length + ' berkas publik di dist/');
