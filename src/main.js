// Interaksi halaman utama. Isi halaman sudah ada di HTML, jadi tanpa file ini pun semuanya tetap terbaca.
document.documentElement.classList.add('js');

// Filter "Selected work"
const filter = document.querySelector('.filter');
filter?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  document.querySelectorAll('.work__list > li').forEach((li) => {
    li.hidden = btn.dataset.filter !== 'all' && li.dataset.kind !== btn.dataset.filter;
  });
});

// Alamat menentukan apa yang terbuka: #case-<slug> = dialog studi kasus, #role-<id> = rincian role.
function route() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  document.querySelectorAll('dialog.case[open]').forEach((d) => { if (d !== target) d.close(); });
  if (target?.matches('dialog.case') && !target.open) { target.showModal(); target.scrollTop = 0; }
  if (target?.matches('details.xp')) target.open = true;
}
window.addEventListener('hashchange', route);
route();

document.querySelectorAll('dialog.case').forEach((dialog) => {
  // klik di luar panel (pada latar gelap) menutup dialog
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  // ditutup → alamat kembali bersih, tanpa menggulir halaman
  dialog.addEventListener('close', () => {
    if (window.location.hash === `#${dialog.id}`) window.history.replaceState(null, '', window.location.pathname + window.location.search);
  });
});

// Timeline: di layar sempit mulai dari bulan terbaru; bar digambar saat pertama kali terlihat.
const timeline = document.querySelector('.tl');
if (timeline) {
  const scroller = timeline.querySelector('.tl__scroll');
  scroller.scrollLeft = scroller.scrollWidth;
  new IntersectionObserver((entries, io) => {
    if (entries.some((en) => en.isIntersecting)) { timeline.classList.add('is-in'); io.disconnect(); }
  }, { threshold: 0.25 }).observe(timeline);
}
