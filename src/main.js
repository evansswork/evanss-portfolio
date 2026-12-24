// Interaksi halaman utama. Isi halaman sudah ada di HTML, jadi tanpa file ini pun semuanya tetap terbaca.
document.documentElement.classList.add('js');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ---------- Selected work: filter + panel pratinjau mengikuti baris yang disorot ----------
const rows = [...document.querySelectorAll('.work__row')];
const panes = [...document.querySelectorAll('.work__pane')];
function preview(slug) {
  rows.forEach((r) => r.classList.toggle('is-current', r.dataset.slug === slug));
  panes.forEach((p) => p.classList.toggle('is-on', p.dataset.pane === slug));
}
rows.forEach((row) => {
  row.addEventListener('pointerenter', () => preview(row.dataset.slug));
  row.addEventListener('focus', () => preview(row.dataset.slug));
});
const filter = document.querySelector('.filter');
filter?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  rows.forEach((r) => { r.parentElement.hidden = btn.dataset.filter !== 'all' && r.parentElement.dataset.kind !== btn.dataset.filter; });
  preview(rows.find((r) => !r.parentElement.hidden)?.dataset.slug);
});

// ---------- Alamat menentukan apa yang terbuka: #case-<slug> = dialog studi kasus, #role-<id> = rincian role ----------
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

// ---------- Header: bilah progres + penanda bagian yang sedang dibaca ----------
const top = document.querySelector('.top');
const links = [...document.querySelectorAll('.top__nav a')];
const sections = links.map((a) => document.querySelector(a.hash));
let queued = false;
function onScroll() {
  queued = false;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  top.style.setProperty('--progress', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0');
  const line = window.scrollY + window.innerHeight * 0.35;
  const current = sections.findLastIndex((s) => s.offsetTop <= line);
  links.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
}
window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// ---------- Angka utama menghitung naik sekali, saat pertama terlihat ----------
function countUp(el) {
  const text = el.textContent;
  const m = text.match(/\d+(?:\.(\d+))?/);
  if (!m) return;
  const end = parseFloat(m[0]), decimals = m[1]?.length || 0, t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 900);
    el.textContent = k < 1 ? text.replace(m[0], (end * (1 - (1 - k) ** 3)).toFixed(decimals)) : text;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------- Elemen yang "masuk" saat pertama terlihat (judul, timeline, trek Method, angka) ----------
const seen = new IntersectionObserver((entries) => {
  entries.filter((en) => en.isIntersecting).forEach((en) => {
    seen.unobserve(en.target);
    en.target.classList.add('is-in');
    if (!reduced) en.target.querySelectorAll('[data-count]').forEach(countUp);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

// ---------- Timeline: mulai dari bulan terbaru di layar sempit; geser kursor untuk melihat bulan mana pun ----------
const timeline = document.querySelector('.tl');
if (timeline) {
  const scroller = timeline.querySelector('.tl__scroll');
  scroller.scrollLeft = scroller.scrollWidth;

  const inner = timeline.querySelector('.tl__inner');
  const months = timeline.querySelector('.tl__months');
  const clips = [...timeline.querySelectorAll('.clip')];
  const playhead = timeline.querySelector('.tl__playhead');
  const readout = timeline.querySelector('.tl__readout');
  const idle = readout.innerHTML;
  const cols = Number(inner.dataset.cols), first = Number(inner.dataset.first);
  const reset = () => { timeline.classList.remove('is-scrubbing'); clips.forEach((c) => c.classList.remove('is-active')); readout.innerHTML = idle; };
  if (window.matchMedia('(hover: hover)').matches) {
    inner.addEventListener('pointermove', (e) => {
      const area = months.getBoundingClientRect();
      const k = Math.floor(((e.clientX - area.left) / area.width) * cols);
      if (k < 0 || k >= cols) { reset(); return; }
      let n = 0;
      clips.forEach((c) => {
        const on = Number(c.dataset.s) <= k && k <= Number(c.dataset.e);
        c.classList.toggle('is-active', on);
        if (on) n += 1;
      });
      timeline.classList.add('is-scrubbing');
      playhead.style.left = `${area.left - inner.getBoundingClientRect().left + ((k + 0.5) / cols) * area.width}px`;
      readout.innerHTML = `<b>${MON[(first + k) % 12]} ${Math.floor((first + k) / 12)}</b><span>${n} ${n === 1 ? 'role' : 'roles'} active</span>`;
    });
    inner.addEventListener('pointerleave', reset);
  }
}

// ---------- Jam setempat di bawah potret ----------
const clock = document.querySelector('#local-time');
if (clock) {
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: clock.dataset.tz });
  const tick = () => { clock.textContent = `${time.format(new Date())} local time`; };
  tick();
  setInterval(tick, 30_000);
}

// ---------- Salin alamat email ----------
document.querySelector('.contact__copy')?.addEventListener('click', async (e) => {
  const btn = e.currentTarget;
  try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'Copied'; } catch { btn.textContent = 'Select the address to copy it'; }
  setTimeout(() => { btn.textContent = 'Copy address'; }, 2200);
});
