// Dijalankan sebelum halaman digambar: menandai JavaScript aktif dan memutuskan apakah layar pembuka tampil.
// Layar pembuka dilewati pada kunjungan berikutnya di sesi yang sama, tautan langsung ke studi kasus / role,
// dan bila pengunjung meminta gerak dikurangi.
(function () {
  var html = document.documentElement;
  html.classList.add('js');
  var skip = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /^#(case|role)-/.test(window.location.hash);
  try { skip = skip || window.sessionStorage.getItem('evan:seen') === '1'; } catch (e) { /* penyimpanan diblokir: tampilkan saja */ }
  if (skip) html.classList.add('no-loader');
  // pengaman: kalau skrip utama gagal dimuat, layar pembuka tetap menghilang
  window.setTimeout(function () { html.classList.add('is-ready'); }, 5000);
})();
